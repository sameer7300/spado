import os
import django
import sys

# Add the project directory to Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

# Set up Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'spado_project.settings')
django.setup()

from django.db import connection

def create_navigation_tables():
    cursor = connection.cursor()
    
    try:
        # Create NavigationItem table
        cursor.execute('''
        CREATE TABLE IF NOT EXISTS core_navigationitem (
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
        CREATE TABLE IF NOT EXISTS core_subnavigationitem (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title VARCHAR(100) NOT NULL,
            url VARCHAR(200) NOT NULL,
            "order" INTEGER NOT NULL DEFAULT 0,
            is_active BOOLEAN NOT NULL DEFAULT 1,
            is_external BOOLEAN NOT NULL DEFAULT 0,
            open_in_new_tab BOOLEAN NOT NULL DEFAULT 0,
            css_class VARCHAR(100) NOT NULL DEFAULT '',
            parent_id INTEGER NOT NULL,
            FOREIGN KEY (parent_id) REFERENCES core_navigationitem (id) DEFERRABLE INITIALLY DEFERRED
        );
        ''')
        
        print("Navigation tables created successfully!")
        
        # Insert some default navigation items
        cursor.execute('''
        INSERT OR IGNORE INTO core_navigationitem (id, title, url, "order", is_active, is_external, open_in_new_tab, css_class)
        VALUES 
        (1, 'Home', '/', 1, 1, 0, 0, ''),
        (2, 'About Us', '/about-us/', 2, 1, 0, 0, ''),
        (3, 'Thematic Areas', '#', 3, 1, 0, 0, ''),
        (4, 'Publications', '/publications/', 4, 1, 0, 0, ''),
        (5, 'Campaigns', '#', 5, 1, 0, 0, ''),
        (6, 'Blog', '/blog/', 6, 1, 0, 0, ''),
        (7, 'News', '/news-updates/', 7, 1, 0, 0, ''),
        (8, 'Contact', '/contact-us/', 8, 1, 0, 0, '');
        ''')
        
        # Insert sub-navigation items for Thematic Areas
        cursor.execute('''
        INSERT OR IGNORE INTO core_subnavigationitem (title, url, "order", is_active, is_external, open_in_new_tab, css_class, parent_id)
        VALUES 
        ('Peacebuilding', '/thematic-areas/peacebuilding/', 1, 1, 0, 0, '', 3),
        ('Youth Engagement', '/thematic-areas/youth-engagement/', 2, 1, 0, 0, '', 3),
        ('Education', '/thematic-areas/education/', 3, 1, 0, 0, '', 3),
        ('Good Governance', '/thematic-areas/good-governance/', 4, 1, 0, 0, '', 3),
        ('Arms Control & Disarmament', '/thematic-areas/arms-control-and-disarmanent/', 5, 1, 0, 0, '', 3),
        ('Emergency Response', '/thematic-areas/emergency-response/', 6, 1, 0, 0, '', 3),
        ('Poverty Reduction', '/thematic-areas/poverty-reduction/', 7, 1, 0, 0, '', 3),
        ('Empowering Civil Societies', '/thematic-areas/empowering-civil-societies/', 8, 1, 0, 0, '', 3),
        ('Research And Analysis', '/thematic-areas/research-and-analysis/', 9, 1, 0, 0, '', 3);
        ''')
        
        # Insert sub-navigation items for Campaigns
        cursor.execute('''
        INSERT OR IGNORE INTO core_subnavigationitem (title, url, "order", is_active, is_external, open_in_new_tab, css_class, parent_id)
        VALUES 
        ('Stop Killer Robots', '/campaigns/stop-killer-robots/', 1, 1, 0, 0, '', 5),
        ('International Campaign To Ban Landmines', '/campaigns/international-campaign-to-ban-landmines/', 2, 1, 0, 0, '', 5),
        ('International Action Network on Small Arms', '/campaigns/international-action-on-small-arms/', 3, 1, 0, 0, '', 5);
        ''')
        
        print("Default navigation items inserted successfully!")
        
    except Exception as e:
        print(f"Error creating tables: {e}")
    finally:
        cursor.close()

if __name__ == "__main__":
    create_navigation_tables()
