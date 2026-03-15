from django.shortcuts import render

# Create your views here.
def get_home(request):
    return render(request, 'home.html') 


def get_level_one(request):
    return render(request, 'level_one.html')