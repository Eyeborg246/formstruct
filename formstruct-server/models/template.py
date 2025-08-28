import json

class TemplateModel:
    def __init__(self):
        self.id = 0
        self.name = ''
        self.description = ''

    def serialize(self):
        return json.dumps({
            'id': self.id,
            'name': self.name,
            'description': self.description
        })