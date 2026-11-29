"""pstack -> WorkBuddy skill migration helper.

STRICT RULE: SRC is read-only. All writes go to DST only.
Standard steps per skill:
  1. copy entire source dir over target (dirs_exist_ok=True)
  2. promote *_cn.* files: remove the un-suffixed twin (approved in original plan step 2), rename *_cn.* -> un-suffixed
  3. replace '.cursor/' -> '.workbuddy/' in text files
No other files are deleted. No English-output rewriting here (handled by agents by context).
"""
import os
import shutil
import sys

SRC = r"E:\AIWorkspace\vibecoding\cursor-plugins\pstack\skills"
DST = r"E:\AIWorkspace\vibecoding\cursor-plugins\.workbuddy\skills"
EXT = ('.md', '.ts', '.json', '.sh', '.cfg', '.tla', '.dot', '.mmd', '.txt', '.tsv')
SEP = chr(92)


def rel(path, base):
    return os.path.relpath(path, base).replace(SEP, '/')


def migrate(skill):
    sd = os.path.join(SRC, skill)
    dd = os.path.join(DST, skill)
    if not os.path.isdir(sd):
        return {'skill': skill, 'error': 'source dir missing: ' + sd}

    shutil.copytree(sd, dd, dirs_exist_ok=True)

    promoted = []
    for root, _dirs, files in os.walk(dd):
        for f in files:
            if '_cn' not in f:
                continue
            cn_path = os.path.join(root, f)
            plain = os.path.join(root, f.replace('_cn', ''))
            # Approved by the original plan step 2: replace the un-suffixed twin.
            if os.path.exists(plain):
                os.remove(plain)
            os.rename(cn_path, plain)
            promoted.append(rel(plain, dd))

    rewritten = []
    for root, _dirs, files in os.walk(dd):
        for f in files:
            if not f.endswith(EXT):
                continue
            p = os.path.join(root, f)
            with open(p, encoding='utf-8', errors='replace') as fh:
                text = fh.read()
            new = text.replace('.cursor/', '.workbuddy/')
            if new != text:
                with open(p, 'w', encoding='utf-8', newline='') as fh:
                    fh.write(new)
                rewritten.append(rel(p, dd))

    return {'skill': skill, 'promoted': promoted, 'rewritten': rewritten}


def main():
    skills = sys.argv[1:]
    if not skills:
        print('usage: python _migrate_helper.py <skill> [skill ...]')
        sys.exit(2)
    for s in skills:
        r = migrate(s)
        if 'error' in r:
            print('%s|ERROR|%s' % (s, r['error']))
        else:
            print('%s|promoted=%d|rewritten=%s' % (
                s, len(r['promoted']), ','.join(r['rewritten']) if r['rewritten'] else '-'))
            for p in r['promoted']:
                print('    PROMOTE ' + p)


if __name__ == '__main__':
    main()
