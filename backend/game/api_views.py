from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth.models import User
from .models import *

@api_view(['GET', 'POST'])
def player_profile(request):
    if request.method == 'GET':
        user, _ = User.objects.get_or_create(username='demo_user')
        profile, _ = PlayerProfile.objects.get_or_create(user=user)
        return Response({
            'trust_score': profile.trust_score,
            'security_score': profile.security_score,
            'privacy_score': profile.privacy_score,
            'happiness_score': profile.happiness_score,
            'current_level': profile.current_level,
            'total_score': profile.total_score
        })
    
@api_view(['GET'])
def get_scenario(request, level=1):
    try:
        scenario = Scenario.objects.filter(level=level).first()
        if not scenario:
            return Response({'error': 'No scenario found'}, status=404)
        
        choices = [{
            'id': choice.id,
            'text': choice.text,
            'safety_level': choice.safety_level
        } for choice in scenario.choices.all()]
        
        return Response({
            'id': scenario.id,
            'title': scenario.title,
            'description': scenario.description,
            'scenario_type': scenario.scenario_type,
            'level': scenario.level,
            'choices': choices
        })
    except Exception as e:
        return Response({'error': str(e)}, status=500)

@api_view(['POST'])
def submit_choice(request):
    try:
        choice_id = request.data.get('choice_id')
        choice = Choice.objects.get(id=choice_id)
        
        user, _ = User.objects.get_or_create(username='demo_user')
        profile, _ = PlayerProfile.objects.get_or_create(user=user)
        
        # Update scores
        profile.trust_score += choice.trust_impact
        profile.security_score += choice.security_impact
        profile.privacy_score += choice.privacy_impact
        profile.happiness_score += choice.happiness_impact
        
        # Clamp scores between 0-100
        profile.trust_score = max(0, min(100, profile.trust_score))
        profile.security_score = max(0, min(100, profile.security_score))
        profile.privacy_score = max(0, min(100, profile.privacy_score))
        profile.happiness_score = max(0, min(100, profile.happiness_score))
        
        profile.save()
        
        GameSession.objects.create(
            player=profile,
            scenario=choice.scenario,
            choice=choice
        )
        
        return Response({
            'feedback': choice.feedback,
            'impacts': {
                'trust': choice.trust_impact,
                'security': choice.security_impact,
                'privacy': choice.privacy_impact,
                'happiness': choice.happiness_impact
            },
            'new_scores': {
                'trust_score': profile.trust_score,
                'security_score': profile.security_score,
                'privacy_score': profile.privacy_score,
                'happiness_score': profile.happiness_score
            }
        })
    except Exception as e:
        return Response({'error': str(e)}, status=500)
