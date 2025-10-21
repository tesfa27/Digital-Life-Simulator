from django.db import models
from django.contrib.auth.models import User

class PlayerProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    trust_score = models.IntegerField(default=50)
    security_score = models.IntegerField(default=50)
    privacy_score = models.IntegerField(default=50)
    happiness_score = models.IntegerField(default=50)
    current_level = models.IntegerField(default=1)
    total_score = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

class Scenario(models.Model):
    SCENARIO_TYPES = [
        ('phishing', 'Phishing Email'),
        ('shopping', 'Online Shopping'),
        ('social', 'Social Media'),
        ('work', 'Work Security'),
        ('misinformation', 'Misinformation')
    ]
    
    title = models.CharField(max_length=200)
    description = models.TextField()
    scenario_type = models.CharField(max_length=20, choices=SCENARIO_TYPES)
    level = models.IntegerField()
    image_url = models.URLField(blank=True)

class Choice(models.Model):
    SAFETY_LEVELS = [
        ('safe', 'Safe'),
        ('risky', 'Risky'),
        ('neutral', 'Neutral')
    ]
    
    scenario = models.ForeignKey(Scenario, on_delete=models.CASCADE, related_name='choices')
    text = models.CharField(max_length=300)
    safety_level = models.CharField(max_length=10, choices=SAFETY_LEVELS)
    trust_impact = models.IntegerField(default=0)
    security_impact = models.IntegerField(default=0)
    privacy_impact = models.IntegerField(default=0)
    happiness_impact = models.IntegerField(default=0)
    feedback = models.TextField()

class GameSession(models.Model):
    player = models.ForeignKey(PlayerProfile, on_delete=models.CASCADE)
    scenario = models.ForeignKey(Scenario, on_delete=models.CASCADE)
    choice = models.ForeignKey(Choice, on_delete=models.CASCADE)
    completed_at = models.DateTimeField(auto_now_add=True)
