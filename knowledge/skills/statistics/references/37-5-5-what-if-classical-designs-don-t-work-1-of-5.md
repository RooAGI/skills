<!-- membrick-skill-reference -->
# 5.5 What if classical designs don't work? (1 of 5)

## Statistics > 5.5 What if classical designs don't work? > What if classical designs don't work?

What if classical designs don't work?

### Reasons designs don't work

Most experimental situations call for standard designs that can be constructed with many statistical software packages. Standard designs have assured degrees of precision, orthogonality, and other optimal properties that are important for the exploratory nature of most experiments. In some situations, however, standard designs are not appropriate or are impractical. These may include situations where

- The required blocking structure or blocking size of the experimental situation does not fit into a standard blocked design

- Not all combinations of the factor settings are feasible, or for some other reason the region of experimentation is constrained or irregularly shaped.

- A classical design needs to be 'repaired'. This can happen due to improper planning with the original design treatment combinations containing forbidden or unreachable combinations that were not considered before the design was generated.

- A nonlinear model is appropriate.

- A quadratic or response surface design is required in the presence of qualitative factors.

- The factors in the experiment include both components of a mixture and other process variables.

- There are multiple sources of variation leading to nested or hierarchical data structures and restrictions on what can be randomized.

- A standard fractional factorial design requires too many treatment combinations for the given amount of time and/or resources.

### Computer- aided designs

When situations such as the above exist, computer-aided designs are a useful option. In some situations, computer-aided designs are the only option an experimenter has.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri51.htm

## Statistics > 5.5 What if classical designs don't work? > An EDA approach to experimental design (part 1 of 2)

An EDA approach to experimental design

### Introduction

This section presents an exploratory data analysis (EDA) approach to analyzing the data from a designed experiment. This material is meant to complement, not replace, the more model-based approach for analyzing experiment designs given in section 4 of this chapter.

Choosing an appropriate design is discussed in detail in section 3 of this chapter.

Starting point

### Problem category

The problem category we will address is the screening problem. Two characteristics of screening problems are:

- There are many factors to consider.

- Each of these factors may be either continuous or discrete.

### Desired output

The desired output from the analysis of a screening problem is:

- A ranked list (by order of importance) of factors.

- The best settings for each of the factors.

- A good model.

- Insight.

### Problem essentials

The essentials of the screening problem are:

- There are k factors with n observations.

- The generic model is:

Y = f(X_1, X_2, ..., X_k) + ε

### Design type

In particular, the EDA approach is applied to 2^k full factorial and 2^k-p fractional factorial designs.

An EDA approach is particularly applicable to screening designs because we are in the preliminary stages of understanding our process.

### EDA philosophy

EDA is not a single technique. It is an approach to analyzing data.

- EDA is data-driven. That is, we do not assume an initial model. Rather, we attempt to let the data speak for themselves.

- EDA is question-based. That is, we select a technique to answer one or more questions.

- EDA utilizes multiple techniques rather than depending on a single technique. Different plots have a different basis, focus, and sensitivities, and therefore may bring out different aspects of the data. When multiple techniques give us a redundancy of conclusions, this increases our confidence that our conclusions are valid. When they give conflicting conclusions, this may be giving us a clue as to the nature of our data.

- EDA tools are often graphical. The primary objective is to provide insight into the data, which graphical techniques often provide more readily than quantitative techniques.

### 10-Step process

The following is a 10-step EDA process for analyzing the data from 2^k full factorial and 2^k-p fractional factorial designs.

- Ordered data plot

- DOE scatter plot

- DOE mean plot

- Interaction effects matrix plot

- Block plot

- DOE Youden plot

- Effects| plot

- Half-normal probability plot

- Cumulative residual standard deviation plot

- DOE contour plot

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri59.htm

## Statistics > 5.5 What if classical designs don't work? > An EDA approach to experimental design (part 2 of 2)

Each of these plots will be presented with the following format:

- Purpose of the plot

- Output of the plot

- Definition of the plot

- Motivation for the plot

- An example of the plot using the defective springs data

- A discussion of how to interpret the plot

- Conclusions we can draw from the plot for the defective springs data

Data set

### Defective springs data

The plots presented in this section are demonstrated with a data set from Box and Bisgaard (1987).

These data are from a 2^3 full factorial data set that contains the following variables:

- Response variable Y = percentage of springs without cracks

- Factor 1 = oven temperature (2 levels: 1450 and 1600 F)

- Factor 2 = carbon concentration (2 levels: 0.5% and 0.7%)

- Factor 3 = quench temperature (2 levels: 70 and 120 F)

```
     Y         X1              X2            X3
  Percent     Oven           Carbon        Quench
Acceptable  Temperature  Concentration   Temperature
----------------------------------------------------
    67         -1              -1            -1
    79         +1              -1            -1
    61         -1              +1            -1
    75         +1              +1            -1
    59         -1              -1            +1
    90         +1              -1            +1
    52         -1              +1            +1
    87         +1              +1            +1
```

(The reader can download the data as a text file.)

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri59.htm

## Statistics > 5.5 What if classical designs don't work? > Ordered data plot (part 1 of 2)

Ordered data plot

### Purpose

The ordered data plot answers the following two questions:

- What is the best setting (based on the data) for each of the k factors?

- What is the most important factor?

In the above two questions, the terms "best" and "important" need more precise definitions.

Settings may be declared as "best" in three different ways:

- "best" with respect to the data;

- "best" on average;

- "best" with respect to predicted values from an adequate model.

In the worst case, each of the above three criteria may yield different "best settings". If that occurs, then the three answers must be consolidated at the end of the 10-step process.

The ordered data plot will yield best settings based on the first criteria (data). That is, this technique yields those settings that correspond to the best response value, with the best value dependent upon the project goals:

- maximization of the response;

- minimization of the response;

- hitting a target for the response.

This, in turn, trivially yields the best response value:

- maximization: the observed maximum data point;

- minimization: the observed minimum data point;

- target: the observed data value closest to the specified target.

With respect to the most "important" factor, this by default refers to the single factor which causes the greatest change in the value of the response variable as we proceed from the "-" setting to the "+" setting of the factor. In practice, if a factor has one setting for the best and near-best response values and the opposite setting for the worst and near-worst response values, then that factor is usually the most important factor.

### Output

The output from the ordered data plot is:

- Primary: Best setting for each of the k factors.

- Secondary: The name of the most important factor.

### Definition

An ordered data plot is formed by:

- Vertical Axis: The ordered (smallest to largest) raw response value for each of the n runs in the experiment.

- Horizontal Axis: The corresponding dummy run index (1 to n) with (at each run) a designation of the corresponding settings (- or +) for each of the k factors.

In essence, the ordered data plot may be viewed as a scatter plot of the ordered data versus a single n-treatment consolidation factor.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri591.htm

## Statistics > 5.5 What if classical designs don't work? > Ordered data plot (part 2 of 2)

### Motivation

To determine the best setting, an obvious place to start is the best response value. What constitutes "best"? Are we trying to maximize the response, minimize the response, or hit a specific target value? This non-statistical question must be addressed and answered by the analyst. For example, if the project goal is ultimately to achieve a large response, then the desired experimental goal is maximization. In such a case, the analyst would note from the plot the largest response value and the corresponding combination of the k-factor settings that yielded that best response.

### Plot for defective springs data

Applying the ordered response plot for the defective springs data set yields the following plot.

### How to interpret

From the ordered data plot, we look for the following:

- best settings;

- most important factor.

Best Settings (Based on the Data):

At the best (highest or lowest or target) response value, what are the corresponding settings for each of the k factors? This defines the best setting based on the raw data.

Most Important Factor:

For the best response point and for the nearby neighborhood of near-best response points, which (if any) of the k factors has consistent settings? That is, for the subset of response values that is best or near-best, do all of these values emanate from an identical level of some factor?

Alternatively, for the best half of the data, does this half happen to result from some factor with a common setting? If yes, then the factor that displays such consistency is an excellent candidate for being declared the "most important factor". For a balanced experimental design, when all of the best/near-best response values come from one setting, it follows that all of the worst/near-worst response values will come from the other setting of that factor. Hence that factor becomes "most important".

At the bottom of the plot, step though each of the k factors and determine which factor, if any, exhibits such behavior. This defines the "most important" factor.

### Conclusions for the defective springs data

The application of the ordered data plot to the defective springs data set results in the following conclusions:

- Best Settings (Based on the Data):

- (X_1, X_2, X_3) = (+, -, +) = (+1, -1, +1) is the best setting since

- the project goal is maximization of the percent acceptable springs;

- Y = 90 is the largest observed response value; and

- (X_1, X_2, X_3) = (+, -, +) at Y = 90.

- Most important factor:

- X_1 is the most important factor since the four largest response values (90, 87, 79, and 75) have factor X_1 at +1, and the four smallest response values (52, 59, 61, and 67) have factor X_1 at -1.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri591.htm

## Statistics > 5.5 What if classical designs don't work? > DOE scatter plot (part 1 of 4)

DOE scatter plot

### Purpose

The DOE (design of experiments) scatter plot answers the following three questions:

- What are the most important factors?

- What is the best setting for each of these important factors?

- What data points are outliers?

In the above questions, the terms "important", "best", and "outliers" need clarification and specificity:

Important

A factor can be "important" if it leads to a significant shift in either the location or the variation of the response variable as we go from the "-" setting to the "+" setting of the factor. Both definitions are relevant and acceptable. The default definition of "important" in engineering/scientific applications is a shift in location. Unless specified otherwise, when a factor is claimed to be important, the implication is that the factor caused a large location shift in the response.

Best

A factor setting is "best" if it results in a typical response that is closest, in location, to the desired project goal (maximization, minimization, target). This desired project goal is an engineering, not a statistical, question, and so the desired optimization goal must be specified by the engineer.

Outlier

A data point is an "outlier" if it comes from a different probability distribution or from a different deterministic model than the remainder of the data. A single outlier in a data set can affect all effect estimates and so in turn can potentially invalidate the factor rankings in terms of importance.

Given the above definitions, the DOE scatter plot is a useful early-step tool for determining the important factors, best settings, and outliers. An alternate name for the DOE scatter plot is "main effects plot".

### Output

The output for the DOE scatter plot is:

- Primary: Identification of the important factors.

- Secondary: Best setting for these factors and identification of outliers.

### Definition

The DOE scatter plot is formed by

- Vertical Axis: The response (= the raw data) for a given setting (- or +) of a factor for each of the k factors.

- Horizontal Axis: The k factors, and the two settings (- and +) within each factor.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri592.htm

## Statistics > 5.5 What if classical designs don't work? > DOE scatter plot (part 2 of 4)

### Motivation

The scatter plot is the primary data analysis tool for determining if and how a response relates to another factor. Determining if such a relationship exists is a necessary first step in converting statistical association to possible engineering cause-and-effect. Looking at how the raw data change as a function of the different levels of a factor is a fundamental step which, it may be argued, should never be skipped in any data analysis.

From such a foundational plot, the analyst invariably extracts information dealing with location shifts, variation shifts, and outliers. Such information may easily be washed out by other "more advanced" quantitative or graphical procedures (even computing and plotting means!). Hence there is motivation for the DOE scatter plot.

If we were interested in assessing the importance of a single factor, and since "important" by default means shift in location, then the simple scatter plot is an ideal tool. A large shift (with little data overlap) in the body of the data from the "-" setting to the "+" setting of a given factor would imply that the factor is important. A small shift (with much overlap) would imply the factor is not important.

The DOE scatter plot is actually a sequence of k such scatter plots with one scatter plot for each factor.

### Plot for defective springs data

The DOE scatter plot for the defective springs data set is as follows.

### How to interpret

As discussed previously, the DOE scatter plot is used to look for the following:

- Most Important Factors;

- Best Settings of the Most Important Factors;

- Outliers.

Each of these will be discussed in turn.

Most Important Factors:

For each of the k factors, as we go from the "-" setting to the "+" setting within the factor, is there a location shift in the body of the data? If yes, then

- Which factor has the biggest such data location shift (that is, has least data overlap)? This defines the "most important factor".

- Which factor has the next biggest shift (that is, has next least data overlap)? This defines the "second most important factor".

- Continue for the remaining factors.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri592.htm

## Statistics > 5.5 What if classical designs don't work? > DOE scatter plot (part 3 of 4)

In practice, the DOE scatter plot will typically only be able to discriminate the most important factor (largest shift) and perhaps the second most important factor (next largest shift). The degree of overlap in remaining factors is frequently too large to ascertain with certainty the ranking for other factors.

Best Settings for the Most Important Factors:

For each of the most important factors, which setting ("-" or "+") yields the "best" response?

In order to answer this question, the engineer must first define "best". This is done with respect to the overall project goal in conjunction with the specific response variable under study. For some experiments (e.g., maximizing the speed of a chip), "best" means we are trying to maximize the response (speed). For other experiments (e.g., semiconductor chip scrap), "best" means we are trying to minimize the response (scrap). For yet other experiments (e.g., designing a resistor) "best" means we are trying to hit a specific target (the specified resistance). Thus the definition of "best" is an engineering precursor to the determination of best settings.

Suppose the analyst is attempting to maximize the response. In such a case, the analyst would proceed as follows:

- For factor 1, for what setting (- or +) is the body of the data higher?

- For factor 2, for what setting (- or +) is the body of the data higher?

- Continue for the remaining factors.

The resulting k-vector of best settings:

(x1best, x2best, ..., xkbest)

is thus theoretically obtained by looking at each factor individually in the DOE scatter plot and choosing the setting (- or +) that has the body of data closest to the desired optimal (maximal, minimal, target) response.

As indicated earlier, the DOE scatter plot will typically be able to estimate best settings for only the first few important factors. Again, the degree of data overlap precludes ascertaining best settings for the remaining factors. Other tools, such as the DOE mean plot, will do a better job of determining such settings.

Outliers:

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri592.htm

## Statistics > 5.5 What if classical designs don't work? > DOE scatter plot (part 4 of 4)

Do any data points stand apart from the bulk of the data? If so, then such values are candidates for further investigation as outliers. For multiple outliers, it is of interest to note if all such anomalous data cluster at the same setting for any of the various factors. If so, then such settings become candidates for avoidance or inclusion, depending on the nature (bad or good), of the outliers.

### Conclusions for the defective springs data

The application of the DOE scatter plot to the defective springs data set results in the following conclusions:

- Most Important Factors:

- X_1 (most important);

- X_2 (of lesser importance);

- X_3 (of least importance).

that is,

- factor 1 definitely looks important;

- factor 2 is a distant second;

- factor 3 has too much overlap to be important with respect to location, but is flagged for further investigation due to potential differences in variation.

- Best Settings:

(X_1, X_2, X_3) = (+, -, -) = (+1, -1, -1)

- Outliers: None detected.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri592.htm

## Statistics > 5.5 What if classical designs don't work? > DOE mean plot (part 1 of 3)

DOE mean plot

### Purpose

The DOE (design of experiments) mean plot answers the following two questions:

- What is the ranked list of factors (not including the interactions)? The ranking is from the most important factor to least important factor.

- What is the best setting for each of the k factors?

In the above two questions, the terms "important" and "best" need clarification and specificity.

A factor can be important if it leads to a significant shift in the location of the response variable as we go from the "-" setting of the factor to the "+" setting of the factor. Alternatively, a factor can be important if it leads to a significant change in variation (spread) as we go from the "-" to the "+" settings. Both definitions are relevant and acceptable. The default definition of "important" in engineering/scientific applications is the former (shift in location). Unless specified to the contrary, when a factor is claimed to be important, the implication is that the factor caused a large location shift in the response.

In this context, a factor setting is best if it results in a typical response that is closest (in location) to the desired project goal (that is, a maximization, minimization, or hitting a target). This desired project goal is an engineering, not a statistical, question, and so the desired optimization goal must be overtly specified by the engineer.

Given the above two definitions of important and best, the DOE mean plot is a useful tool for determining the important factors and for determining the best settings.

An alternate name for the DOE mean plot is the "main effects plot".

### Output

The output from the DOE mean plot is:

- Primary: A ranked list of the factors (not including interactions) from most important to least important.

- Secondary: The best setting for each of the k factors.

### Definition

The DOE mean plot is formed by:

- Vertical Axis: The mean response for a given setting ("-" or "+") of a factor, for each of the k factors.

- Horizontal Axis: The k factors and the two settings ("-" and "+") within each factor.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri593.htm

## Statistics > 5.5 What if classical designs don't work? > DOE mean plot (part 2 of 3)

### Motivation

If we were interested in assessing the importance of a single factor, and since important, by default, means shift in location, and the average is the simplest location estimator, a reasonable graphics tool to assess a single factor's importance would be a simple mean plot. The vertical axis of such a plot would be the mean response for each setting of the factor and the horizontal axis is the two settings of the factor: "-" and "+" (-1 and +1). A large difference in the two means would imply the factor is important while a small difference would imply the factor is not important.

The DOE mean plot is actually a sequence of k such plots, with one mean plot for each factor. To assist in comparability and relative importance, all of the mean plots are on the same scale.

### Plot for defective springs data

Applying the DOE mean plot to the defective springs data yields the following plot.

### How to interpret

From the DOE mean plot, we look for the following:

- A ranked list of factors from most important to least important.

- The best settings for each factor (on average).

Ranked List of Factors--Most Important to Least Important:

For each of the k factors, as we go from the "-" setting to the "+" setting for the factor, is there a shift in location of the average response?

If yes, we would like to identify the factor with the biggest shift (the "most important factor"), the next biggest shift (the "second most important factor"), and so on until all factors are accounted for.

Since we are only plotting the means and each factor has identical (-,+) = (-1,+1) coded factor settings, the above simplifies to

- What factor has the steepest line? This is the most important factor.

- The next steepest line? This is the second most important factor.

- Continue for the remaining factors.

This ranking of factors based on local means is the most important step in building the definitive ranked list of factors as required in screening experiments.

Best Settings (on Average):

For each of the k factors, which setting (- or +) yields the "best" response?

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri593.htm

## Statistics > 5.5 What if classical designs don't work? > DOE mean plot (part 3 of 3)

In order to answer this, the engineer must first define "best". This is done with respect to the overall project goal in conjunction with the specific response variable under study. For some experiments, "best" means we are trying to maximize the response (e.g., maximizing the speed of a chip). For other experiments, "best" means we are trying to minimize the response (e.g., semiconductor chip scrap). For yet other experiments, "best" means we are trying to hit a specific target (e.g., designing a resistor to match a specified resistance). Thus the definition of "best" is a precursor to the determination of best settings.

For example, suppose the analyst is attempting to maximize the response. In that case, the analyst would proceed as follows:

- For factor 1, what setting (- or +) has the largest average response?

- For factor 2, what setting (- or +) has the largest average response?

- Continue for the remaining factors.

The resulting k-vector of best settings:

(x1best, x2best, ..., xkbest)

is in general obtained by looking at each factor individually in the DOE mean plot and choosing that setting (- or +) that has an average response closest to the desired optimal (maximal, minimal, target) response.

This candidate for best settings is based on the averages. This k-vector of best settings should be similar to that obtained from the DOE scatter plot, though the DOE mean plot is easier to interpret.

### Conclusions for the defective springs data

The application of the DOE mean plot to the defective springs data set results in the following conclusions:

- Ranked list of factors (excluding interactions):

- X_1 (most important). Qualitatively, this factor looks definitely important.

- X_2 (of lesser importantance). Qualitatively, this factor is a distant second to X_1.

- X_3 (unimportant). Qualitatively, this factor appears to be unimportant.

- Best settings (on average):

(X_1, X_2, X_3) = (+, -, +) = (+1, -1, +1)

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri593.htm

## Statistics > 5.5 What if classical designs don't work? > Interaction effects matrix plot (part 1 of 8)

Interaction effects matrix plot

### Purpose

The interaction effects matrix plot is an extension of the DOE mean plot to include both main effects and 2-factor interactions (the DOE mean plot focuses on main effects only). The interaction effects matrix plot answers the following two questions:

- What is the ranked list of factors (including 2-factor interactions), ranked from most important to least important; and

- What is the best setting for each of the k factors?

For a k-factor experiment, the effect on the response could be due to main effects and various interactions all the way up to k-term interactions. As the number of factors, k, increases, the total number of interactions increases exponentially. The total number of possible interactions of all orders = 2^k - 1 - k. Thus for k = 3, the total number of possible interactions = 4, but for k = 7 the total number of possible interactions = 120.

In practice, the most important interactions are likely to be 2-factor interactions. The total number of possible 2-factor interactions is

(k; 2) = (k!)/(2!(k - 2)!) = (k(k - 1))/2

Thus for k = 3, the number of 2-factor interactions = 3, while for k = 7, the number of 2-factor interactions = 21.

It is important to distinguish between the number of interactions that are active in a given experiment versus the number of interactions that the analyst is capable of making definitive conclusions about. The former depends only on the physics and engineering of the problem. The latter depends on the number of factors, k, the choice of the k factors, the constraints on the number of runs, n, and ultimately on the experimental design that the analyst chooses to use. In short, the number of possible interactions is not necessarily identical to the number of interactions that we can detect.

Note that

- with full factorial designs, we can uniquely estimate interactions of all orders;

- with fractional factorial designs, we can uniquely estimate only some (or at times no) interactions; the more fractionated the design, the fewer interactions that we can estimate.

### Output

The output for the interaction effects matrix plot is

- Primary: Ranked list of the factors (including 2-factor interactions) with the factors are ranked from important to unimportant.

- Secondary: Best setting for each of the k factors.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri594.htm

## Statistics > 5.5 What if classical designs don't work? > Interaction effects matrix plot (part 2 of 8)

### Definition

The interaction effects matrix plot is an upper right-triangular matrix of mean plots consisting of k main effects plots on the diagonal and k*(k-1)/2 2-factor interaction effects plots on the off-diagonal.

In general, interactions are not the same as the usual (multiplicative) cross-products. However, for the special case of 2-level designs coded as (-, +) = (-1, +1), the interactions are identical to cross-products. By way of contrast, if the 2-level designs are coded otherwise (e.g., the (1, 2) notation espoused by Taguchi and others), then this equivalance is not true. Mathematically,

{-1, +1} x {-1, +1} => {-1, +1}

but

{1, 2} x {1, 2} => {1, 2, 4}

Thus, coding does make a difference. We recommend the use of the (-, +) coding.

It is remarkable that with the - and + coding, the 2-factor interactions are dealt with, interpreted, and compared in the same way that the k main effects are handled. It is thus natural to include both 2-factor interactions and main effects within the same matrix plot for ease of comparison.

For the off-diagonal terms, the first construction step is to form the horizontal axis values, which will be the derived values (also - and +) of the cross-product. For example, the settings for the X_1*X_2 interaction are derived by simple multiplication from the data as shown below.

X_1

X_2

X_1*X_2

Thus X_1, X_2, and X_1*X_2 all form a closed (-, +) system. The advantage of the closed system is that graphically interactions can be interpreted in the exact same fashion as the k main effects.

After the entire X_1*X_2 vector of settings has been formed in this way, the vertical axis of the X_1*X_2 interaction plot is formed:

- the plot point above X_1*X2 = "-" is simply the mean of all response values for which X_1*X_2 = "-"

- the plot point above X_1*X_2 = "+" is simply the mean of all response values for which X_1*X_2 = "+".

We form the plots for the remaining 2-factor interactions in a similar fashion.

All the mean plots, for both main effects and 2-factor interactions, have a common scale to facilitate comparisons. Each mean plot has

- Vertical Axis: The mean response for a given setting (- or +) of a given factor or a given 2-factor interaction.

- Horizontal Axis: The 2 settings (- and +) within each factor, or within each 2-factor interaction.

- Legend:

- A tag (1, 2, ..., k, 12, 13, etc.), with 1 = X_1, 2 = X_2, ..., k = X_k, 12 = X_1*X_2, 13 = X_1*X_3, 35 = X_3*X_5, 123 = X_1*X_2*X_3, etc.) which identifies the particular mean plot; and

- The least squares estimate of the factor (or 2-factor interaction) effect. These effect estimates are large in magnitude for important factors and near-zero in magnitude for unimportant factors.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri594.htm

## Statistics > 5.5 What if classical designs don't work? > Interaction effects matrix plot (part 3 of 8)

In a later section, we discuss in detail the models associated with full and fractional factorial 2-level designs. One such model representation is

Y = μ + β_1 X_1 + β_2 X_2 + β_12 X_1 X_2 +... + ε

For factor variables coded with + and - settings, the β_i coefficient is one half of the effect estimate due to factor X_i. Thus, if we multiply the least-squares coefficients by two, due to orthogonality, we obtain the simple difference of means at the + setting and the - setting. This is true for the k main factors. It is also true for all two-factor and multi-factor interactions.

Thus, visually, the difference in the mean values on the plot is identically the least squares estimate for the effect. Large differences (steep lines) imply important factors while small differences (flat lines) imply unimportant factors.

### Motivation

As discussed in detail above, the next logical step beyond main effects is displaying 2-factor interactions, and this plot matrix provides a convenient graphical tool for examining the relative importance of main effects and 2-factor interactions in concert. To do so, we make use of the striking aspect that in the context of 2-level designs, the 2-factor interactions are identical to cross-products and the 2-factor interaction effects can be interpreted and compared the same way as main effects.

### Plot for defective springs data

Constructing the interaction effects matrix plot for the defective springs data set yields the following plot.

### How to interpret

From the interaction effects matrix, we can draw three important conclusions:

- Important Factors (including 2-factor interactions);

- Best Settings;

- Confounding Structure (for fractional factorial designs).

We discuss each of these in turn.

- Important factors (including 2-factor interactions):

- Jointly compare the k main factors and the k*(k-1)/2 2-factor interactions. For each of these subplots, as we go from the "-" setting to the "+" setting within a subplot, is there a shift in location of the average data (yes/no)? Since all subplots have a common (-1, +1) horizontal axis, questions involving shifts in location translate into questions involving steepness of the mean lines (large shifts imply steep mean lines while no shifts imply flat mean lines).

- Identify the factor or 2-factor interaction that has the largest shift (based on averages). This defines the "most important factor". The largest shift is determined by the steepest line.

- Identify the factor or 2-factor interaction that has the next largest shift (based on averages). This defines the "second most important factor". This shift is determined by the next steepest line.

- Continue for the remaining factors.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri594.htm

## Statistics > 5.5 What if classical designs don't work? > Interaction effects matrix plot (part 4 of 8)

This ranking of factors and 2-factor interactions based on local means is a major step in building the definitive list of ranked factors as required for screening experiments.

- Best settings:

- For each factor (of the k main factors along the diagonal), which setting (- or +) yields the "best" (highest/lowest) average response?

- Note that the experimenter has the ability to change settings for only the k main factors, not for any 2-factor interactions. Although a setting of some 2-factor interaction may yield a better average response than the alternative setting for that same 2-factor interaction, the experimenter is unable to set a 2-factor interaction setting in practice. That is to say, there is no "knob" on the machine that controls 2-factor interactions; the "knobs" only control the settings of the k main factors.

- How then does this matrix of subplots serve as an improvement over the k best settings that one would obtain from the DOE mean plot? There are two common possibilities:

- Steep Line:

- For those main factors along the diagonal that have steep lines (that is, are important), choose the best setting directly from the subplot. This will be the same as the best setting derived from the DOE mean plot.

- Flat line:

- For those main factors along the diagonal that have flat lines (that is, are unimportant), the naive conclusion to use either setting, perhaps giving preference to the cheaper setting or the easier-to-implement setting, may be unwittingly incorrect. In such a case, the use of the off-diagonal 2-factor interaction information from the interaction effects matrix is critical for deducing the better setting for this nominally "unimportant" factor.

- To illustrate this, consider the following example:

- Suppose the factor X_1 subplot is steep (important) with the best setting for X_1 at "+".

- Suppose the factor X_2 subplot is flat (unimportant) with both settings yielding about the same mean response.

Then what setting should be used for X_2? To answer this, consider the following two cases:

- Case 1. If the X_1*X_2 interaction plot happens also to be flat (unimportant), then choose either setting for X_2 based on cost or ease.

- Case 2. On the other hand, if the X_1*X_2 interaction plot is steep (important), then this dictates a prefered setting for X_2 not based on cost or ease.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri594.htm
