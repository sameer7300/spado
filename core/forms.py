from django import forms

class ContactForm(forms.Form):
    PRODUCT_CHOICES = (
        ('Suggestions', 'Suggestions'),
        ('Questions', 'Questions'),
        ('Complain', 'Complain'),
        ('Request', 'Request'),
        ('Other', 'Other'),
    )

    username = forms.CharField(max_length=100, widget=forms.TextInput(attrs={'placeholder': 'Your Name'}))
    email = forms.EmailField(widget=forms.EmailInput(attrs={'placeholder': 'Your email'}))
    phone = forms.CharField(max_length=20, widget=forms.TextInput(attrs={'placeholder': 'Phone Number'}))
    products = forms.ChoiceField(choices=PRODUCT_CHOICES)
    message = forms.CharField(widget=forms.Textarea(attrs={'placeholder': 'Type message'}))
