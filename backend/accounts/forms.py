from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from django.contrib.auth.forms import UserCreationForm,UserChangeForm
from  .models import CustomUser


class CustomUserCreationForm(UserCreationForm):
      class Meta(UserCreationForm.Meta):
            model = CustomUser
            fields = ("email",)
class CustomUserChangeForm(UserChangeForm):
      class Meta:
            model = CustomUser
            fields = ("email",)
