# Generated manually for navigation models

from django.db import migrations, models
import django.db.models.deletion


class Migration(migrations.Migration):

    dependencies = [
        ('core', '0017_auto_20250816_0319'),
    ]

    operations = [
        migrations.CreateModel(
            name='NavigationItem',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('title', models.CharField(max_length=100)),
                ('url', models.CharField(help_text="URL path (e.g., '/about/', '/contact/', 'https://external.com')", max_length=200)),
                ('order', models.PositiveIntegerField(default=0, help_text='Order of appearance in navigation')),
                ('is_active', models.BooleanField(default=True)),
                ('is_external', models.BooleanField(default=False, help_text='Check if this is an external link')),
                ('open_in_new_tab', models.BooleanField(default=False, help_text='Open link in new tab')),
                ('css_class', models.CharField(blank=True, help_text='Additional CSS classes', max_length=100)),
            ],
            options={
                'verbose_name': 'Navigation Item',
                'verbose_name_plural': 'Navigation Items',
                'ordering': ['order', 'title'],
            },
        ),
        migrations.CreateModel(
            name='SubNavigationItem',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('title', models.CharField(max_length=100)),
                ('url', models.CharField(help_text="URL path (e.g., '/about/', '/contact/', 'https://external.com')", max_length=200)),
                ('order', models.PositiveIntegerField(default=0, help_text='Order of appearance in dropdown')),
                ('is_active', models.BooleanField(default=True)),
                ('is_external', models.BooleanField(default=False, help_text='Check if this is an external link')),
                ('open_in_new_tab', models.BooleanField(default=False, help_text='Open link in new tab')),
                ('css_class', models.CharField(blank=True, help_text='Additional CSS classes', max_length=100)),
                ('parent', models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name='sub_items', to='core.navigationitem')),
            ],
            options={
                'verbose_name': 'Sub Navigation Item',
                'verbose_name_plural': 'Sub Navigation Items',
                'ordering': ['order', 'title'],
            },
        ),
    ]
