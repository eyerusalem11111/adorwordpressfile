import os
import glob

files = glob.glob('src/**/*', recursive=True)
code_files = [f for f in files if f.endswith(('.ts', '.tsx', '.js', '.jsx'))]

word_replacements = [
    ('setOptimisticCommissionStatus', 'setOptimisticServiceFeeStatus'),
    ('setCommissionMethods', 'setServiceFeeMethods'),
    ('setCommissionRefs', 'setServiceFeeRefs'),
    ('setCommissionReceipts', 'setServiceFeeReceipts'),
    ('setCommissionPhones', 'setServiceFeePhones'),
    ('setCommissionBoas', 'setServiceFeeBoas'),
    ('commission_receipt_', 'service_fee_receipt_'),
]

for filepath in code_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    changed = False
    for old, new in word_replacements:
        if old in content:
            content = content.replace(old, new)
            changed = True
            
    if changed:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated pass 3: {filepath}")

print("Commission removal pass 3 completed.")
