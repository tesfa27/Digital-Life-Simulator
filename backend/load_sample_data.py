import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from game.models import Scenario, Choice

# Sample scenarios
scenarios_data = [
    {
        'title': 'Suspicious Bank Email',
        'description': 'You receive an email claiming to be from your bank asking you to verify your account by clicking a link. The email looks official but something feels off.',
        'scenario_type': 'phishing',
        'level': 1,
        'choices': [
            {
                'text': 'Click the link immediately to verify my account',
                'safety_level': 'risky',
                'trust_impact': -10,
                'security_impact': -15,
                'privacy_impact': -10,
                'happiness_impact': -5,
                'feedback': 'Dangerous choice! This was a phishing email. Clicking suspicious links can lead to identity theft and financial loss. Always verify emails by contacting your bank directly.'
            },
            {
                'text': 'Check the sender email address and report as phishing',
                'safety_level': 'safe',
                'trust_impact': 5,
                'security_impact': 10,
                'privacy_impact': 5,
                'happiness_impact': 5,
                'feedback': 'Excellent! You correctly identified this as a phishing attempt. Reporting suspicious emails helps protect others and shows good cyber hygiene.'
            },
            {
                'text': 'Ignore the email completely',
                'safety_level': 'neutral',
                'trust_impact': 0,
                'security_impact': 2,
                'privacy_impact': 0,
                'happiness_impact': 0,
                'feedback': 'Safe choice, but you could do better. While ignoring is safer than clicking, reporting phishing emails helps protect the community.'
            }
        ]
    },
    {
        'title': 'Social Media Privacy Settings',
        'description': 'You just joined a new social media platform. It asks about your privacy preferences and suggests making your profile public to "connect with more people".',
        'scenario_type': 'social',
        'level': 1,
        'choices': [
            {
                'text': 'Make everything public for maximum connections',
                'safety_level': 'risky',
                'trust_impact': -5,
                'security_impact': -5,
                'privacy_impact': -15,
                'happiness_impact': 3,
                'feedback': 'Risky choice! Public profiles expose personal information to strangers, scammers, and data collectors. This can lead to identity theft and privacy violations.'
            },
            {
                'text': 'Keep profile private and only accept known contacts',
                'safety_level': 'safe',
                'trust_impact': 5,
                'security_impact': 8,
                'privacy_impact': 15,
                'happiness_impact': 2,
                'feedback': 'Smart choice! Private profiles protect your personal information and give you control over who sees your content. Quality connections matter more than quantity.'
            },
            {
                'text': 'Use default settings without checking',
                'safety_level': 'neutral',
                'trust_impact': -2,
                'security_impact': -3,
                'privacy_impact': -5,
                'happiness_impact': 0,
                'feedback': 'Not ideal. Default settings often favor the platform over your privacy. Always review and customize privacy settings to protect yourself.'
            }
        ]
    }
]

# Create scenarios and choices
for scenario_data in scenarios_data:
    choices_data = scenario_data.pop('choices')
    scenario, created = Scenario.objects.get_or_create(
        title=scenario_data['title'],
        defaults=scenario_data
    )
    
    if created:
        for choice_data in choices_data:
            Choice.objects.create(scenario=scenario, **choice_data)
        print(f"Created scenario: {scenario.title}")
    else:
        print(f"Scenario already exists: {scenario.title}")

print("Sample data loaded successfully!")