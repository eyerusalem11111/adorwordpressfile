import os
import re

files = glob.glob('/app/applet/src/**/*', recursive=True)
code_files = [f for f in files if f.endswith(('.ts', '.tsx', '.js', '.jsx'))]

word_replacements = [
    # camelCase identifiers
    ('commissionStatus', 'serviceFeeStatus'),
    ('commissionChoice', 'serviceFeeChoice'),
    ('commissionMethod', 'serviceFeeMethod'),
    ('commissionReference', 'serviceFeeReference'),
    ('commissionReceiptUrl', 'serviceFeeReceiptUrl'),
    ('commissionModel', 'serviceFeeModel'),
    ('commissionNotice', 'serviceFeeNotice'),
    ('handleTutorSubmitCommission', 'handleTutorSubmitServiceFee'),
    ('handleAdminUpdateCommission', 'handleAdminUpdateServiceFee'),
    ('handleDeleteCommissionOrApplication', 'handleDeleteServiceFeeOrApplication'),
    ('onSubmitCommission', 'onSubmitServiceFee'),
    ('onUpdateCommissionStatus', 'onUpdateServiceFeeStatus'),
    ('selectCommissionTitle', 'selectServiceFeeTitle'),
    ('kpiCommissions', 'kpiServiceFees'),
    ('kpiCommissionsSub', 'kpiServiceFeesSub'),
    ('deskCommissionsTitle', 'deskServiceFeesTitle'),
    ('deskCommissionsDesc', 'deskServiceFeesDesc'),
    ('thCommissionOption', 'thServiceFeeOption'),
]

for filepath in code_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    changed = False
    for old, new in word_replacements:
        if old in content:
            content = content.replace(old, new)
            changed = True
            
    # Generic replacements for English commission -> service fee
    # Be careful with case
    content_new = re.sub(r'\bCommissions\b', 'Service Fees', content)
    content_new = re.sub(r'\bcommissions\b', 'service fees', content_new)
    content_new = re.sub(r'\bCommission\b', 'Service Fee', content_new)
    content_new = re.sub(r'\bcommission\b', 'service fee', content_new)
    
    # Multilingual terms for commission
    # Amharic: ኮሚሽን -> የአገልግሎት ክፍያ
    content_new = content_new.replace('የኮሚሽን አሰራር', 'የአገልግሎት ክፍያ አሰራር')
    content_new = content_new.replace('የኮሚሽን ካርድ', 'የአገልግሎት ክፍያ ካርድ')
    content_new = content_new.replace('የኮሚሽን አማራጮች', 'የአገልግሎት ክፍያ አማራጮች')
    content_new = content_new.replace('ወርሃዊ ኮሚሽን', 'ወርሃዊ የአገልግሎት ክፍያ')
    content_new = content_new.replace('የማገናኘት ኮሚሽን', 'የማገናኘት አገልግሎት ክፍያ')
    content_new = content_new.replace('ኮሚሽን', 'የአገልግሎት ክፍያ')
    
    # Oromo: komishinii / komishiniin / komishanka -> kaffaltii tajaajilaa
    content_new = content_new.replace('komishinii', 'kaffaltii tajaajilaa')
    content_new = content_new.replace('Komishiniin', 'Kaffaltii Tajaajilaa')
    content_new = content_new.replace('Komishanka', 'Kaffaltii Tajaajilaa')
    content_new = content_new.replace('komishanka', 'kaffaltii tajaajilaa')
    
    if content_new != content or changed:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content_new)
        print(f"Updated: {filepath}")

print("Commission removal script completed.")
