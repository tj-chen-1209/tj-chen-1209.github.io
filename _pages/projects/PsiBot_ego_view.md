---
title: "Ego-View Video-to-Robot Pipeline (Prototype)"
permalink: /projects/psibot-ego-view/
project_id: psibot-ego-view
mathjax: false
---

{% include project_header.html %}

## Reconstructing motion from a moving camera

In first-person video, a hand can move across the image even when it is stationary in the room. To use this footage for robot demonstrations, I needed to separate hand motion from camera motion and recover distances at a consistent scale.

## My Work

- Prototyped bimanual hand trajectory reconstruction by combining hand pose estimation, camera tracking, and metric depth.
- Worked on coordinate alignment and retargeting human hand trajectories to robot motion.
- Worked on MuJoCo replay to inspect retargeted motion.

## Prototype scope

During my PsiBot internship I worked on reconstruction, retargeting and replay as separate components. Connecting them into a single workflow and validating the resulting demonstrations for policy training remain open steps.

The implementation is maintained in a private repository. My related [exoskeleton-glove teleoperation project](/projects/psibot-dexterous-teleop/) is described separately.
