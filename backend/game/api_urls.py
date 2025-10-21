from django.urls import path
from . import api_views

urlpatterns = [
    path('profile/', api_views.player_profile, name='player_profile'),
    path('scenario/<int:level>/', api_views.get_scenario, name='get_scenario'),
    path('choice/', api_views.submit_choice, name='submit_choice'),
]
