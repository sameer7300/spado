#!/usr/bin/env python
import os
import sys
import django

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'spado_project.settings')
django.setup()

from django.db import connection

def create_tables():
    with connection.cursor() as cursor:
        # Drop existing tables if they exist
        cursor.execute('DROP TABLE IF EXISTS core_subnavigationitem;')
        cursor.execute('DROP TABLE IF EXISTS core_navigationitem;')
        
        # Create NavigationItem table
        cursor.execute('''
            CREATE TABLE core_navigationitem (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title VARCHAR(100) NOT NULL,
                url VARCHAR(200) NOT NULL,
                "order" INTEGER NOT NULL DEFAULT 0,
                is_active BOOLEAN NOT NULL DEFAULT 1,
                is_external BOOLEAN NOT NULL DEFAULT 0,
                open_in_new_tab BOOLEAN NOT NULL DEFAULT 0,
                css_class VARCHAR(100) NOT NULL DEFAULT ''
            );
        ''')
        
        # Create SubNavigationItem table
        cursor.execute('''
            CREATE TABLE core_subnavigationitem (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title VARCHAR(100) NOT NULL,
                url VARCHAR(200) NOT NULL,
                "order" INTEGER NOT NULL DEFAULT 0,
                is_active BOOLEAN NOT NULL DEFAULT 1,
                is_external BOOLEAN NOT NULL DEFAULT 0,
                open_in_new_tab BOOLEAN NOT NULL DEFAULT 0,
                css_class VARCHAR(100) NOT NULL DEFAULT '',
                parent_id INTEGER NOT NULL,
                FOREIGN KEY (parent_id) REFERENCES core_navigationitem (id)
            );
        ''')
        
        print("Tables created successfully!")

if __name__ == '__main__':
    create_tables()
