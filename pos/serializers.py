from rest_framework import serializers

from .models import RestaurantLayout, Table


class TableSerializer(serializers.ModelSerializer):
    class Meta:
        model = Table
        fields = ["id", "layout", "table_number", "capacity", "x", "y", "rotation", "shape"]


class RestaurantLayoutSerializer(serializers.ModelSerializer):
    tables = TableSerializer(many=True, read_only=True)

    class Meta:
        model = RestaurantLayout
        fields = ["id", "name", "floor_number", "layout_data", "tables", "created_at", "updated_at"]
