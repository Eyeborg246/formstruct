import os

_env = {
    'SQL_URL': os.environ.get('SQL_URL'),    
    'DATA_PATH': os.environ.get('DATA_PATH'),
    'CORS_ALLOW_ORIGIN': os.environ.get('CORS_ALLOW_ORIGIN')
}

if os.path.exists('.env'):
    with open('.env') as env_file:
        while True:
            line = env_file.readline()
            if line == '':
                break
            p = line.split('=')
            if len(p) >= 2:
                _env[p[0]] = p[1].strip()

def get_env(key):
    if key in _env:
        return _env[key]
    return ''        
