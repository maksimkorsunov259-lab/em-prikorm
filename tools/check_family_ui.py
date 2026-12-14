"""Compare local copies of shared diary controls before a release."""
import argparse
from pathlib import Path


REFERENCE = Path(__file__).resolve().parents[1]
PROJECTS = ('dyshu-diary', 'em-moloko', 'em-yaytso', 'em-prikorm', 'ne-krapiva')
SHARED = ('family-header.css', 'family-header.js', 'family-controls.css', 'family-patients.css',
          'family-calendar.css', 'family-calendar.js')


def check(project):
    if not project.is_dir():
        yield f'Не найдена папка {project}'
        return
    for name in SHARED:
        asset = project / name
        if not asset.is_file():
            yield f'{project.name} — отсутствует {name}'
        elif asset.read_bytes() != (REFERENCE / name).read_bytes():
            yield f'{project.name} — отличается {name}'
    for name in ('index.html', 'sw.js'):
        source = project / name
        if not source.is_file():
            yield f'{project.name} — отсутствует {name}'
            continue
        text = source.read_text(encoding='utf-8')
        for asset in SHARED:
            if asset not in text:
                yield f'{project.name} — в {name} отсутствует ссылка на {asset}'


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('projects', nargs='*', type=Path,
                        help='Папки проектов для сравнения с ЕмПрикормом')
    args = parser.parse_args()
    projects = args.projects or [REFERENCE.parent / app for app in PROJECTS]
    errors = [error for project in projects for error in check(project)]
    if errors:
        raise SystemExit('\n'.join(errors))
    print('Общие файлы совпадают и включены в страницу и офлайн-версию.')
