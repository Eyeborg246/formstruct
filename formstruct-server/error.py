class AppException(Exception):
    def __init__(self, error):
        self.error = error

    def __repr__(self):
        return f'Application Exception: {self.error}'