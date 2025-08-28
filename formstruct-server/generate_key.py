import env
import os
import secrets

def create_key():
    config_path = os.path.join(env._env['data_path'], 'config')
    if not os.path.exists(config_path):
        os.makedirs(config_path)
        secret_path = os.path.join(config_path, 'secret.key')
        with open(secret_path, 'w') as s_output:
            s_output.write(secrets.token_hex(32))


if __name__ == '__main__':
    create_key()
