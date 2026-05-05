from rest_framework.routers import DefaultRouter

from django.urls import path

from .views import LayoutDetailView, RestaurantLayoutViewSet, SaveLayoutView, TableViewSet


router = DefaultRouter()
router.register("layouts", RestaurantLayoutViewSet, basename="layout")
router.register("tables", TableViewSet, basename="table")

urlpatterns = [
    path("layout/save/", SaveLayoutView.as_view(), name="layout-save"),
    path("layout/<int:floor_number>/", LayoutDetailView.as_view(), name="layout-detail"),
    *router.urls,
]
