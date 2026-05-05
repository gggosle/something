from django.db import transaction
from rest_framework import status, viewsets
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import RestaurantLayout, Table
from .serializers import RestaurantLayoutSerializer, TableSerializer


class RestaurantLayoutViewSet(viewsets.ModelViewSet):
    queryset = RestaurantLayout.objects.prefetch_related("tables")
    serializer_class = RestaurantLayoutSerializer


class TableViewSet(viewsets.ModelViewSet):
    queryset = Table.objects.select_related("layout")
    serializer_class = TableSerializer


class LayoutDetailView(APIView):
    def get(self, request, floor_number):
        layout = RestaurantLayout.objects.filter(floor_number=floor_number).prefetch_related("tables").first()
        if layout is None:
            return Response(
                {
                    "floor_number": floor_number,
                    "name": f"Floor {floor_number}",
                    "layout_data": [],
                    "tables": [],
                }
            )

        return Response(RestaurantLayoutSerializer(layout).data)


class SaveLayoutView(APIView):
    @transaction.atomic
    def post(self, request):
        floor_number = request.data.get("floor_number")
        name = request.data.get("name")
        layout_data = request.data.get("layout_data", [])
        tables = request.data.get("tables", [])

        if floor_number is None or not name:
            return Response(
                {"detail": "floor_number and name are required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if not isinstance(layout_data, list) or not isinstance(tables, list):
            return Response(
                {"detail": "layout_data and tables must be arrays."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        layout, _ = RestaurantLayout.objects.update_or_create(
            floor_number=floor_number,
            defaults={
                "name": name,
                "layout_data": layout_data,
            },
        )

        layout.tables.all().delete()
        Table.objects.bulk_create(
            [
                Table(
                    layout=layout,
                    table_number=table.get("table_number", ""),
                    capacity=table.get("capacity", 0),
                    x=table.get("x", 0),
                    y=table.get("y", 0),
                    rotation=table.get("rotation", 0),
                    shape=table.get("shape", "rect"),
                )
                for table in tables
            ]
        )

        layout.refresh_from_db()
        return Response(RestaurantLayoutSerializer(layout).data, status=status.HTTP_200_OK)
