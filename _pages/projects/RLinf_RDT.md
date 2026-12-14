---
title: "RDT Integration into RLinf"
permalink: /projects/rlinf-rdt/
project_id: rlinf-rdt
mathjax: false
---

{% include project_header.html %}

## Why evaluation works and PPO needs another step

To evaluate a checkpoint, RLinf only needs an action it can execute. To update the policy with PPO, RLinf also compares how likely the **same action** is under the current policy and the policy that collected the rollout. It computes this ratio from the difference between their action log probabilities.

RDT generates an action chunk by repeatedly denoising a noisy sample. The sampler exposes the parameters of individual denoising steps, but it does not directly return the log probability of the final action. Different denoising paths can lead to the same output. The probability of one such path therefore does not give the marginal probability of that action.

## What I implemented and tested

- **Observations.** I extended the LIBERO wrapper and RLinf rollout workers to pass seven arm joint positions and two gripper joint positions to RDT.
- **Action generation.** I wrapped DDPM sampling as an RLinf policy, extracted end-effector deltas and gripper commands from each action chunk, and clamped them to LIBERO’s control limits.
- **Checkpoint evaluation.** I corrected a 180° image rotation mismatch between training data and simulator observations, then ran LIBERO rollouts through RLinf’s evaluation runner.

## Open question

I retained the denoising trajectory and the posterior mean and variance at each step. These make it possible to investigate an alternative objective over denoising transitions. The next experiment would test whether that objective provides stable policy updates on LIBERO.
