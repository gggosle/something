from django.db import models


class RestaurantLayout(models.Model):
    name = models.CharField(max_length=120)
    floor_number = models.PositiveIntegerField(unique=True)
    layout_data = models.JSONField(default=list, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["floor_number"]

    def __str__(self):
        return f"Floor {self.floor_number}: {self.name}"


class Table(models.Model):
    layout = models.ForeignKey(
        RestaurantLayout,
        related_name="tables",
        on_delete=models.CASCADE,
    )
    table_number = models.CharField(max_length=40)
    capacity = models.PositiveIntegerField()
    x = models.FloatField()
    y = models.FloatField()
    rotation = models.FloatField(default=0)
    shape = models.CharField(max_length=20, default="rect")

    class Meta:
        ordering = ["table_number"]
        constraints = [
            models.UniqueConstraint(
                fields=["layout", "table_number"],
                name="unique_table_number_per_layout",
            )
        ]

    def __str__(self):
        return f"Table {self.table_number}"
