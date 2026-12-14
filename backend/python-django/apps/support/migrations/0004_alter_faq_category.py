from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('support', '0003_contactinquiry_support_con_user_id_db1424_idx'),
    ]

    operations = [
        migrations.AlterField(
            model_name='faq',
            name='category',
            field=models.CharField(
                choices=[
                    ('usage', '사용방법'),
                    ('account', '계정'),
                    ('technical', '기술'),
                    ('notes', '노트'),
                    ('pricing', '요금'),
                    ('security', '보안'),
                    ('support', '고객지원'),
                    ('other', '기타'),
                ],
                default='usage',
                max_length=50,
                verbose_name='카테고리',
            ),
        ),
    ]
