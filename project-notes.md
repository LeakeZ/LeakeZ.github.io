# Technical project notes

Leake Zegeye Kahsay, PhD | [Portfolio](https://leakez.github.io/)

For each project, these notes cover what went in, how it worked, what I measured and where it fell short. The first two are image-based inspection problems: finding a region in an image, measuring it and deciding what it is.

## 1. Tumour classification from ultrasound images

PhD course project, 2021 | MATLAB | public dataset

**Starting point:** a 2018 study by other authors, *The Effect of Segmentation Errors on the Classification of Breast Ultrasound Images*, used with permission. It tested how cropping errors affect a support vector machine on 50 hospital images. I kept their 25-feature design, texture-feature code, support vector machine setup and scoring function.

**What was new in my project,** done with help from a friend who works in cancer imaging: a different public dataset of 647 images, a new step that crops the tumour from a mask instead of a hand-drawn yellow outline, a Naive Bayes comparison, and a new analysis and report. The 3D confusion-matrix plot uses a function by Zoya Gavrilov.

### How it works

1.  **Input:** 647 greyscale ultrasound images, 437 benign and 210 malignant, each with a mask drawn around the tumour.

2.  **Find the region:** measure every blob in the mask, keep the largest, and crop the image to its bounding box, clipped to the image edges.

3.  **Measure texture:** build grey-level co-occurrence matrices with 64 grey levels, at a distance of 5 pixels and angles of 0°, 45°, 90° and 135°. Compute 23 measures such as contrast, correlation, entropy and homogeneity, and average them over the four angles.

4.  **Measure shape:** perimeter divided by the width plus height of the box, and filled area divided by box area. Irregular outlines score differently from smooth ones.

5.  **Classify:** standardise the 25 features and train a support vector machine with an RBF kernel. Compare it with Naive Bayes on the same features.

6.  **Test:** leave-one-out cross-validation, so every image is predicted by a model that never saw it.

### Result

| **Model**              | **Accuracy** | **Specificity** | **Sensitivity** | **Missed malignant** | **False alarms** |
|------------------------|--------------|-----------------|-----------------|----------------------|------------------|
| Support vector machine | 92.4%        | 97.9%           | 81.0%           | 40 of 210            | 9 of 437         |
| Naive Bayes            | 75.1%        | 68.6%           | 88.6%           | 24 of 210            | 137 of 437       |

Naive Bayes assumes the features are independent. Many texture measures move together, which helps explain its false alarms.

### Limits and next step

- The next step for me is to rewrite the whole pipeline myself in Python.

- The masks were drawn by experts, so this tests classification only. A real product would have to find the region itself.

- For screening, a missed tumour costs more than a false alarm. The model should weight the malignant class more heavily, then compare against a small CNN.

## 2. Face detection, matching and speed from drone video

PhD course project in a team of four, 2022 | Python, OpenCV, LabelMe, DeepFace

**My part:** I took part in every stage, including several weeks of filming sessions as one of the people being recorded, the analysis, the report and the presentation. A more experienced teammate led the early machine-learning work.

### How it works

1.  **Capture:** film groups wearing near-identical white clothing with a DJI Mavic drone and a depth camera, moving and static, by day and in the evening.

2.  **Label:** draw a box and name for each face. One 3840 × 2160 clip has 808 frames and 8,014 boxes. A Python script filled in the frames between hand-labelled key frames, 40 frames apart, by moving each box corner in a straight line.

3.  **Detect and describe:** find faces in each frame, then use a pre-trained OpenFace network to turn each one into 128 numbers.

4.  **Match:** compare each face with one reference photo per person by cosine distance. Assign the closest pair first, then remove that person and face, so nobody is matched twice in a frame.

5.  **Score automatically:** count a match as correct when the centre of the detected box falls inside the labelled box for that person.

6.  **Estimate speed:** count direction changes of the face box as half-steps and multiply by an average step length of 0.762 m.

### Result

| **Measure, 524-frame clip with 10 people** | **Value**            |
|--------------------------------------------|----------------------|
| Faces detected                             | 1,837 of 5,240 (35%) |
| Detected faces matched correctly           | 380 (20.7%)          |

Detection was poor when people were far away, badly lit or turned away from the camera, and good when they came close in good light. Detection limited everything after it.

### Limits and next step

- One reference photo per person and no face alignment. More photos per person and an alignment step come first.

- Speed had no ground truth, because drone height and camera angle were not recorded. Next time I would put an object of known size in the scene and log the camera position.

## 3. Real-time AI controller for moving targets

PhD research, 2025 | Python 3.12, PyTorch | code developed with AI coding assistants

### Problem

A panel of reflectors steers light from a lamp to two moving receivers. Each reflector must be assigned to one receiver and the lamp’s power split between them. With 100 reflectors there are 2^100 possible assignments, so searching for the best one live is not practical.

### How it works

1.  **Simulator:** a 5 × 5 × 3 m room with direct and reflected light paths. Receiver tilt drifts over time (mean 10°, correlation 0.9 from step to step), people block the light depending on distance, and ambient light adds non-Gaussian noise.

2.  **Network:** 121 inputs, two hidden layers of 256 units with ReLU, about 176,000 parameters. The outputs are 200 scores for the 100 reflector choices, a continuous power split and a value estimate.

3.  **Keeping actions valid:** power shares are forced to add up to one, with the larger share going to the weaker receiver, so the network cannot output an impossible setting.

4.  **Training:** PPO with clip 0.2, GAE 0.95, discount 0.99, learning rate 0.0003 and gradient clipping at 0.5. The minimum-rate target rose in stages, and light level, lamp power and sensor response were randomised in each episode.

5.  **Test:** 50 fixed layouts, with every method on the same laptop CPU.

### Result

| **Method**          | **Time per decision** | **Fairness (max 1.0)** | **Service target met** |
|---------------------|-----------------------|------------------------|------------------------|
| AI controller (PPO) | 2.0 ms                | 0.99                   | 100%                   |
| Genetic algorithm   | 1,600 ms              | 1.00                   | 100%                   |
| Particle swarm      | 3,000 ms              | 1.00                   | 100%                   |
| Greedy rule         | 20 ms                 | 0.61                   | 0%                     |
| Random              | 0.06 ms               | 0.73                   | 10%                    |

Total throughput was almost the same for every method. The gain is fairness at high speed: search-quality decisions roughly 800 to 1,500 times faster.

### Limits and next step

- It matched the search methods up to an ambient-light factor of 0.75 and failed at 1.0. The next step is to train on brighter conditions.

- Its guaranteed minimum rate was about 8 to 10% lower than the search methods. All results are simulated, so hardware testing is still to do.

## 4. Optical positioning

PhD research, published 2025 | MATLAB

- **Accuracy limit:** modelled how light reaches the sensors on the receiver, then derived the Cramér–Rao bound, the best accuracy any method could reach with that geometry and noise.

- **Optimiser:** an iterative method that updates one group of variables at a time. In simulation it cut positioning error by 72% and raised throughput by 9.5% compared with no reflector panel (IEEE Wireless Communications Letters).

- **Learning version:** a Double DQN agent with layers of 128, 64 and 32 units, a 500,000-step replay buffer and batches of 128. At 25 W it reached 0.4 cm simulated error, 33% better than random and slightly better than greedy.

## 5. Electronics: repair, build and measurement

- **Lab repair, Mekelle:** over several summers, with fellow instructors, I went through the electronics and communications labs, recorded what worked, traced faults in IC boards and teaching equipment, repaired them and restocked parts. Soldering included 0402 and 0603 surface-mount components.

- **Equipment:** set technical requirements for new lab equipment, prepared tenders and checked deliveries against the specification.

- **Instruments used:** oscilloscopes, signal generators, spectrum analysers, vector network analysers and power meters.

- **Speech-encryption circuit (BSc, team of five):** a crystal oscillator and counter chain timed an ADC0804 converter. The digital speech was encrypted with a pseudo-random sequence, then decrypted, converted back, filtered and amplified. We built it on a circuit board with its own regulated supply.

- **Software modem (C#):** modulated files into .wav audio and recovered them, with each block of the communications chain written in software. It was a research prototype.

## 6. Robotics, microcontrollers and Python training

- **Robot soccer and makers lab, 2016 – 2019:** set up the programme with iCog Labs, secured the equipment budget, organised teams across mechanics, electronics and computing, trained students in Arduino and Raspberry Pi, and co-delivered workshops on microcontrollers, sensors and servo motors. Our student team won the national competition.

- **ARM Cortex-M0+ labs, Khalifa University:** lab instructor on the FRDM-KL25Z board. Labs covered assembly, GPIO, UART, hardware timers, interrupts and ADC/DAC. The class project was a 4 × 4 keypad scanner in embedded C that drives one row low at a time and reads the columns.

- **TigraiCodes Python course:** co-designed and taught Python 3 in Jupyter. Topics ran from data types and structures through loops, functions and recursion to a small project, each with a morning and an afternoon lab, plus quizzes with worked solutions. 62 of 72 students completed the first two rounds.

## 7. Vision projects at Mekelle University, 2019 – 20

- **Drone crop monitoring:** principal investigator of a large-scale university project. I rented a DJI drone, coordinated the aerial filming, and helped with the computer vision work alongside two colleagues. The project files were lost during the war, so I do not quote results.

- **Driver drowsiness detection:** our team of four developed the software. The design used a dashboard camera and a Raspberry Pi 3. OpenCV finds the face, locates the eyes and tracks them between frames. The ratio of eye height to width shows whether they are closed, and an alarm sounds if they stay closed for too many frames. My assigned role was noise reduction and coordinating the tests.

- **Wildlife counting from drone images (proposal):** team member on a proposal for Kafta Sheraro National Park, led by a colleague. It planned colour and thermal cameras, object detection with YOLO or Faster R-CNN, and tracking so that animals are not counted twice. My planned role was reducing sensor noise.
