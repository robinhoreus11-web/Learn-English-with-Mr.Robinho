# Bengali text of the pronunciation course (written with the Arabic in pron_course.py)
from pron_course import PRON, BN
L = {f'lib:c-pron:{i}': BN[les['code']] for i, les in enumerate(PRON)}
