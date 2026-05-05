from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("pos", "0001_initial"),
    ]

    operations = [
        migrations.RenameField(
            model_name="restaurantlayout",
            old_name="floor_name",
            new_name="name",
        ),
        migrations.RenameField(
            model_name="restaurantlayout",
            old_name="static_elements",
            new_name="layout_data",
        ),
        migrations.AddField(
            model_name="restaurantlayout",
            name="floor_number",
            field=models.PositiveIntegerField(default=1, unique=True),
            preserve_default=False,
        ),
        migrations.AddField(
            model_name="table",
            name="shape",
            field=models.CharField(default="rect", max_length=20),
        ),
    ]

