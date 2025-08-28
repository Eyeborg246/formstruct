import db
from env import get_env


def do_setup():
    db.setup(get_env('SQL_URL'))
    pass

if __name__ == '__main__':
    do_setup()