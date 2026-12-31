<!-- membrick-skill-reference -->
# 5.1 Introduction

## Statistics > 5.1 Introduction > Introduction

Introduction

### This section describes the basic concepts of the Design of Experiments (DOE)

This section introduces the basic concepts, terminology, goals and procedures underlying the proper statistical design of experiments. Design of experiments is abbreviated as DOE throughout this chapter.

Topics covered are:

- What is experimental design or DOE?

- What are the goals or uses of DOE?

- What are the steps in DOE?

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section1/pri1.htm

## Statistics > 5.1 Introduction > What is experimental design? (part 1 of 2)

What is experimental design?

### Experimental Design (or DOE) economically maximizes information

In an experiment, we deliberately change one or more process variables (or factors) in order to observe the effect the changes have on one or more response variables. The (statistical) design of experiments (DOE) is an efficient procedure for planning experiments so that the data obtained can be analyzed to yield valid and objective conclusions.

DOE begins with determining the objectives of an experiment and selecting the process factors for the study. An Experimental Design is the laying out of a detailed experimental plan in advance of doing the experiment. Well chosen experimental designs maximize the amount of "information" that can be obtained for a given amount of experimental effort.

The statistical theory underlying DOE generally begins with the concept of process models.

Process Models for DOE

### Black box process model

It is common to begin with a process model of the `black box' type, with several discrete or continuous input factors that can be controlled--that is, varied at will by the experimenter--and one or more measured output responses. The output responses are assumed continuous. Experimental data are used to derive an empirical (approximation) model linking the outputs and inputs. These empirical models generally contain first and second-order terms.

Often the experiment has to account for a number of uncontrolled factors that may be discrete, such as different machines or operators, and/or continuous such as ambient temperature or humidity. Figure 1.1 illustrates this situation.

FIGURE 1.1 A `Black Box' Process Model Schematic

### Models for DOE's

The most common empirical models fit to the experimental data take either a linear form or quadratic form.

### Linear model

A linear model with two factors, X_1 and X_2, can be written as

Y = β_0 + β_1 X_1 + β_2 X_2 + β_12 X_1 X_2 + experimental error

Here, Y is the response for given levels of the main effects X_1 and X_2 and the X_1X_2 term is included to account for a possible interaction effect between X_1 and X_2. The constant β_0 is the response of Y when both main effects are 0.

For a more complicated example, a linear model with three factors X_1, X_2, X_3 and one response, Y, would look like (if all possible terms were included in the model)

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section1/pri11.htm

## Statistics > 5.1 Introduction > What is experimental design? (part 2 of 2)

Y = β_0 + β_1 X_1 + β_2 X_2 + β_3 X_3 + β_12 X_1 X_2 +; β_13 X_1 X_3 + β_23 X_2 X_3 + β_123 X_1 X_2 X_3 +; experimental error

The three terms with single "X's" are the main effects terms. There are k(k-1)/2 = 3*2/2 = 3 two-way interaction terms and 1 three-way interaction term (which is often omitted, for simplicity). When the experimental data are analyzed, all the unknown "β" parameters are estimated and the coefficients of the "X" terms are tested to see which ones are significantly different from 0.

### Quadratic model

A second-order (quadratic) model (typically used in response surface DOE's with suspected curvature) does not include the three-way interaction term but adds three more terms to the linear model, namely

β_11 X_1^2 + β_22 X_2^2 + β_33 X_3^2

Note: Clearly, a full model could include many cross-product (or interaction) terms involving squared X's. However, in general these terms are not needed and most DOE software defaults to leaving them out of the model.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section1/pri11.htm

## Statistics > 5.1 Introduction > What are the uses of DOE? (part 1 of 4)

What are the uses of DOE?

### DOE is a multipurpose tool that can help in many situations

Below are seven examples illustrating situations in which experimental design can be used effectively:

- Choosing Between Alternatives

- Selecting the Key Factors Affecting a Response

- Response Surface Modeling to:

- Hit a Target

- Reduce Variability

- Maximize or Minimize a Response

- Make a Process Robust (i.e., the process gets the "right" results even though there are uncontrollable "noise" factors)

- Seek Multiple Goals

- Regression Modeling

Choosing Between Alternatives (Comparative Experiment)

Supplier A vs. supplier B? Which new additive is the most effective? Is catalyst `x' an improvement over the existing catalyst? These and countless other choices between alternatives can be presented to us in a never-ending parade. Often we have the choice made for us by outside factors over which we have no control. But in many cases we are also asked to make the choice. It helps if one has valid data to back up one's decision.

The preferred solution is to agree on a measurement by which competing choices can be compared, generate a sample of data from each alternative, and compare average results. The 'best' average outcome will be our preference. We have performed a comparative experiment!

### Types of comparitive studies

Sometimes this comparison is performed under one common set of conditions. This is a comparative study with a narrow scope - which is suitable for some initial comparisons of possible alternatives. Other comparison studies, intended to validate that one alternative is perferred over a wide range of conditions, will purposely and systematically vary the background conditions under which the primary comparison is made in order to reach a conclusion that will be proven valid over a broad scope. We discuss experimental designs for each of these types of comparisons in Sections 5.3.3.1 and 5.3.3.2.

Selecting the Key Factors Affecting a Response (Screening Experiments)

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section1/pri12.htm

## Statistics > 5.1 Introduction > What are the uses of DOE? (part 2 of 4)

### Selecting the few that matter from the many possible factors

Often there are many possible factors, some of which may be critical and others which may have little or no effect on a response. It may be desirable, as a goal by itself, to reduce the number of factors to a relatively small set (2-5) so that attention can be focussed on controlling those factors with appropriate specifications, control charts, etc.

Screening experiments are an efficient way, with a minimal number of runs, of determining the important factors. They may also be used as a first step when the ultimate goal is to model a response with a response surface. We will discuss experimental designs for screening a large number of factors in Sections 5.3.3.3, 5.3.3.4 and 5.3.3.5.

Response Surface Modeling a Process

### Some reasons to model a process

Once one knows the primary variables (factors) that affect the responses of interest, a number of additional objectives may be pursued. These include:

- Hitting a Target

- Maximizing or Minimizing a Response

- Reducing Variation

- Making a Process Robust

- Seeking Multiple Goals

What each of these purposes have in common is that experimentation is used to fit a model that may permit a rough, local approximation to the actual surface. Given that the particular objective can be met with such an approximate model, the experimental effort is kept to a minimum while still achieving the immediate goal.

These response surface modeling objectives will now be briefly expanded upon.

Hitting a Target

### Often we want to "fine tune" a process to consistently hit a target

This is a frequently encountered goal for an experiment.

One might try out different settings until the desired target is `hit' consistently. For example, a machine tool that has been recently overhauled may require some setup `tweaking' before it runs on target. Such action is a small and common form of experimentation. However, rather than experimenting in an ad hoc manner until we happen to find a setup that hits the target, one can fit a model estimated from a small experiment and use this model to determine the necessary adjustments to hit the target.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section1/pri12.htm

## Statistics > 5.1 Introduction > What are the uses of DOE? (part 3 of 4)

More complex forms of experimentation, such as the determination of the correct chemical mix of a coating that will yield a desired refractive index for the dried coat (and simultaneously achieve specifications for other attributes), may involve many ingredients and be very sensitive to small changes in the percentages in the mix. Fitting suitable models, based on sequentially planned experiments, may be the only way to efficiently achieve this goal of hitting targets for multiple responses simultaneously.

Maximizing or Minimizing a Response

### Optimizing a process output is a common goal

Many processes are being run at sub-optimal settings, some of them for years, even though each factor has been optimized individually over time. Finding settings that increase yield or decrease the amount of scrap and rework represent opportunities for substantial financial gain. Often, however, one must experiment with multiple inputs to achieve a better output. Section 5.3.3.6 on second-order designs plus material in Section 5.5.3 will be useful for these applications.

FIGURE 1.1 Pathway up the process response surface to an `optimum'

Reducing Variation

### Processes that are on target, on the average, may still have too much variability

A process may be performing with unacceptable consistency, meaning its internal variation is too high.

Excessive variation can result from many causes. Sometimes it is due to the lack of having or following standard operating procedures. At other times, excessive variation is due to certain hard-to-control inputs that affect the critical output characteristics of the process. When this latter situation is the case, one may experiment with these hard-to-control factors, looking for a region where the surface is flatter and the process is easier to manage. To take advantage of such flatness in the surface, one must use designs - such as the second-order designs of Section 5.3.3.6 - that permit identification of these features. Contour or surface plots are useful for elucidating the key features of these fitted models. See also 5.5.3.1.4.

### Graph of data before variation reduced

It might be possible to reduce the variation by altering the setpoints (recipe) of the process, so that it runs in a more `stable' region.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section1/pri12.htm

## Statistics > 5.1 Introduction > What are the uses of DOE? (part 4 of 4)

### Graph of data after process variation reduced

Finding this new recipe could be the subject of an experiment, especially if there are many input factors that could conceivably affect the output.

Making a Process Robust

An item designed and made under controlled conditions will be later `field tested' in the hands of the customer and may prove susceptible to failure modes not seen in the lab or thought of by design. An example would be the starter motor of an automobile that is required to operate under extremes of external temperature. A starter that performs under such a wide range is termed `robust' to temperature.

Designing an item so that it is robust calls for a special experimental effort. It is possible to stress the item in the design lab and so determine the critical components affecting its performance. A different gauge of armature wire might be a solution to the starter motor, but so might be many other alternatives. The correct combination of factors can be found only by experimentation.

Seeking Multiple Goals

A product or process seldom has just one desirable output characteristic. There are usually several, and they are often interrelated so that improving one will cause a deterioration of another. For example: rate vs. consistency; strength vs. expense; etc.

Any product is a trade-off between these various desirable final characteristics. Understanding the boundaries of the trade-off allows one to make the correct choices. This is done by either constructing some weighted objective function (`desirability function') and optimizing it, or examining contour plots of responses generated by a computer program, as given below.

### Sample contour plot of deposition rate and capability

FIGURE 1.4 Overlaid contour plot of Deposition Rate and Capability (Cp)

Regression Modeling

### Regression models ( Chapter 4 ) are used to fit more precise models

Sometimes we require more than a rough approximating model over a local region. In such cases, the standard designs presented in this chapter for estimating first- or second-order polynomial models may not suffice. Chapter 4 covers the topic of experimental design and analysis for fitting general models for a single explanatory factor. If one has multiple factors, and either a nonlinear model or some other special model, the computer-aided designs of Section 5.5.2 may be useful.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section1/pri12.htm

## Statistics > 5.1 Introduction > What are the steps of DOE?

What are the steps of DOE?

### Key steps for DOE

Obtaining good results from a DOE involves these seven steps:

- Set objectives

- Select process variables

- Select an experimental design

- Execute the design

- Check that the data are consistent with the experimental assumptions

- Analyze and interpret the results

- Use/present the results (may lead to further runs or DOE's).

### A checklist of practical considerations

Important practical considerations in planning and running experiments are

- Check performance of gauges/measurement devices first.

- Keep the experiment as simple as possible.

- Check that all planned runs are feasible.

- Watch out for process drifts and shifts during the run.

- Avoid unplanned changes (e.g., swap operators at halfway point).

- Allow some time (and back-up material) for unexpected events.

- Obtain buy-in from all parties involved.

- Maintain effective ownership of each step in the experimental plan.

- Preserve all the raw data--do not keep only summary averages!

- Record everything that happens.

- Reset equipment to its original state after the experiment.

The Sequential or Iterative Approach to DOE

It is often a mistake to believe that `one big experiment will give the answer.'

A more useful approach to experimental design is to recognize that while one experiment might provide a useful result, it is more common to perform two or three, or maybe more, experiments before a complete answer is attained. In other words, an iterative approach is best and, in the end, most economical. Putting all one's eggs in one basket is not advisable.

### Each stage provides insight for next stage

The reason an iterative approach frequently works best is because it is logical to move through stages of experimentation, each stage providing insight as to how the next experiment should be run.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section1/pri13.htm
