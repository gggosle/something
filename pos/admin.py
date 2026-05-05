from django.contrib import admin

from .models import RestaurantLayout, Table


@admin.register(RestaurantLayout)
class RestaurantLayoutAdmin(admin.ModelAdmin):
    list_display = ("id", "floor_number", "name", "created_at", "updated_at")
    search_fields = ("name",)


@admin.register(Table)
class TableAdmin(admin.ModelAdmin):
    list_display = ("id", "table_number", "capacity", "layout", "x", "y", "rotation", "shape")
    list_filter = ("layout", "capacity")
    search_fields = ("table_number",)
