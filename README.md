# Pyflow — Python through Maths

**An AI-assisted, mathematics-first Python learning website designed by Liew Quan Kuan (`5155414e`).**

Pyflow is a personal learning project created because I learn mathematical and computational ideas more effectively through visual explanations. My goal is to bridge the gap between knowing mathematics and writing Python programs, from the first calculations to introductory AI and robotics concepts.

## What Pyflow offers

- 90 lessons with simple-English explanations, the purpose of each concept, editable examples and common beginner mistakes.
- 96 structured flowcharts, including six guided projects, with labelled decisions, loops and step-by-step visual traces.
- 270 programming exercises across Normal, Intermediate and Advanced levels, with expected outputs and automated checks.
- An interactive Python 3.12 playground running in a browser worker using Pyodide 0.27.7.
- Progress, bookmarks, quiz results and code drafts saved locally in the browser.

## Development approach and my contribution

I set the learning objectives, selected the mathematics-first approach, and specified the lesson structure, three progressive assessments per lesson, expected outputs, flowchart conventions and progress tracking. I used ChatGPT as an AI-assisted development partner to help structure the curriculum, generate and revise the implementation, and prepare tests. This project demonstrates my ability to define requirements and turn a learning need into an interactive tool; it is not a claim that I independently wrote all of the code or have mastered the advanced topics covered.

## Learning references

The following resources are the readings linked in Pyflow's original Resources section. They guided curriculum planning and provide pathways for further study; the website is not a reproduction of the repositories or their courses.

| Resource | How it informed Pyflow |
| --- | --- |
| [Official Python Tutorial](https://docs.python.org/3/tutorial/) | Core Python language concepts, control flow, data structures, modules, errors and classes |
| [30 Days of Python](https://github.com/Asabeneh/30-Days-Of-Python) | Progressive foundational exercises |
| [Practical Python](https://github.com/dabeaz-course/practical-python) | Working with functions, data and practical programs |
| [The Algorithms — Python](https://github.com/TheAlgorithms/Python) | Reference implementations of sorting, search and graph algorithms |
| [Project Based Learning](https://github.com/practical-tutorials/project-based-learning) | Ideas for progressing toward independent projects |
| [Advanced Python Mastery](https://github.com/dabeaz-course/python-mastery) | Advanced Python functions, objects and language mechanisms |
| [CPython](https://github.com/python/cpython) | Reference interpreter, standard library and tests |
| [ML for Beginners](https://github.com/microsoft/ML-For-Beginners) | Introductory machine learning workflow and model evaluation |
| [PyTorch Tutorials](https://github.com/pytorch/tutorials) | Neural networks, automatic differentiation and optimisation |
| [PythonRobotics](https://github.com/AtsushiSakai/PythonRobotics) | Mathematical models of robotics, localisation, feedback and motion |
| [Basic elements of flowcharts](https://qualifications.pearson.com/content/dam/pdf/GCSE/Computer%20Science/2016/teaching-and-learning-materials/Hodder-education-sample-chapter.pdf#page=11) | Flowchart notation and decision paths |

## Run locally

Serve the repository root as a static site rather than opening `index.html` directly:

```sh
python -m http.server 8000
```

Open <http://localhost:8000>. The first Python run loads the bundled runtime; no external API keys are required. To check the lesson flowchart structures and exercise solutions, run `node flow-test.cjs` and `node verify.cjs` from the repository root.

## GitHub Pages edition

This static edition is adapted directly from the original Pyflow Site (version 4). The curriculum, interface, flowcharts and Python runtime are retained. GitHub Pages does not provide the original server-side account database, so progress is saved on the current browser/device rather than synced to a signed-in account. The original Site is unchanged. Clearing site data removes locally saved progress.

Advanced AI and robotics lessons are introductory, simplified Python models. Examples requiring external packages such as PyTorch are intended to be run separately in a local Python environment.

## Third-party credits

[Pyodide](https://github.com/pyodide/pyodide/tree/0.27.7) and [CPython](https://github.com/python/cpython/tree/3.12) provide the browser Python runtime. Their licenses and the licenses for bundled fonts and icons are included in `licenses/`.
