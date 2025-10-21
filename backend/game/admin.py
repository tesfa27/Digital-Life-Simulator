from django.contrib import admin
from .models import PlayerProfile, Scenario, Choice, GameSession

@admin.register(PlayerProfile)
class PlayerProfileAdmin(admin.ModelAdmin):
    list_display = ['user', 'trust_score', 'security_score', 'privacy_score', 'happiness_score', 'current_level']
    list_filter = ['current_level', 'created_at']

@admin.register(Scenario)
class ScenarioAdmin(admin.ModelAdmin):
    list_display = ['title', 'scenario_type', 'level']
    list_filter = ['scenario_type', 'level']

@admin.register(Choice)
class ChoiceAdmin(admin.ModelAdmin):
    list_display = ['scenario', 'text', 'safety_level']
    list_filter = ['safety_level', 'scenario__level']

@admin.register(GameSession)
class GameSessionAdmin(admin.ModelAdmin):
    list_display = ['player', 'scenario', 'choice', 'completed_at']
    list_filter = ['completed_at', 'choice__safety_level']
