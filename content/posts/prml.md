---
title: "classical  ml vs deep learning: bone age study"
date: "2025-11-20"
topics:
  - projects
  - machine learning
---

### training 3 models...who will come out on top??

This project started as a question in my Pattern Recognition and Machine Learning course:  
How much better is deep learning really — compared to classical machine learning — on real-world medical image data?

Instead of taking the answer for granted, I decided to test it properly.

I worked on automated Bone Age Assessment (BAA) using the Radiological Society of North America (RSNA) Bone Age dataset, which contains pediatric hand X-rays along with chronological bone age labels.

The goal was simple in theory:  
Predict bone age (in years) from hand X-ray images.  

But the approach wasn’t simple - I intentionally implemented three fundamentally different modeling paradigms to compare them head-to-head.

#### The Dataset & Preprocessing

The dataset (from Kaggle’s RSNA Bone Age challenge) contains:
+ Hand X-ray images
+ Bone age in months
+ Patient sex

I converted bone age into years to frame it as a regression problem.

Gender was encoded as a binary feature and incorporated into all models - not as an afterthought, but as a biologically relevant signal, since skeletal maturation differs across sexes.

For deep learning approaches, images were:
+ Resized (e.g., 256×256 for ResNet)
+ Normalized
+ Augmented using Albumentations (flip, rotate, affine, blur) to prevent overfitting

This project forced me to think carefully about preprocessing - especially since medical images behave very differently from natural images.

#### Approach 1: Classical Machine Learning

I started with a traditional pipeline.

Instead of feeding raw images to a neural network, I extracted hand-crafted features:

+ Histogram of Oriented Gradients (HOG)
+ Local Binary Patterns (LBP)

These capture edges and local texture patterns — crucial for identifying bone structure and ossification details.

I concatenated these features with the gender feature and trained a Random Forest Regressor.

This approach felt very “old school” - explicit feature engineering, structured inputs, interpretable model.

**Test MAE: 2.15 years**

What surprised me was that it performed reasonably well. Even without deep learning, structured morphological features captured meaningful skeletal information.

It reminded me that classical ML is not obsolete - it’s just different.

#### Approach 2: Custom CNN (From Scratch)

Next, I built a custom Convolutional Neural Network.

The architecture included:
+ Multiple Conv2D layers
+ Max pooling
+ Global Average Pooling
+ Dense layers

The image features were combined with the gender scalar input before the final regression layer.  
I trained it end-to-end using Mean Absolute Error (MAE) as the loss.  
This model had more expressive power than the classical approach - but it underperformed.  

**Test MAE: 2.60 years**

This was a humbling result. -_-

It showed me that simply using a CNN does not guarantee performance. Training deep networks from scratch on limited medical data is difficult. The model struggled to learn rich representations from scratch.

I also experimented with a secondary classification task (Child / Adolescent / Adult), and the model collapsed on older age groups — achieving near-zero recall for adults.

That failure was actually one of the most educational parts of the project.

#### Approach 3: Transfer Learning with ResNet50

Finally, I implemented transfer learning using ResNet50 pre-trained on ImageNet.

Instead of training everything from scratch:
+ I froze early convolutional layers.
+ Added a custom regression head.
+ Concatenated gender features before the final output layer.

This approach leveraged rich hierarchical feature representations learned from millions of images.

The difference was dramatic.

**Test MAE: 1.45 years**

That’s:  
+ ~33% improvement over classical ML
+ ~44% improvement over the custom CNN

This result made something very clear:

Pretrained deep architectures contain incredibly powerful generalized feature extractors — even for medical domains.

#### Error Analysis & Model Behavior

I didn’t stop at metrics.

1. Gender-Based Performance Gap

The ResNet50 model achieved:  
+ Male MAE: 1.31 years
+ Female MAE: 1.56 years

This raised an important question about representation bias or differential skeletal maturation patterns. It highlighted how model evaluation must go beyond aggregate metrics.

2. Age Group Failure in Classification

In the classification experiment, the custom CNN completely failed to distinguish older age groups.

The model likely struggled due to:  
+ Subtle radiographic differences between adolescent and adult stages
+ Imbalanced dataset distribution
+ Insufficient network depth

This reinforced how model capacity and data distribution shape performance.

3. Interpretability with Grad-CAM

To understand what the best-performing model was “looking at,” I implemented Grad-CAM visualizations.

The heatmaps showed attention concentrated around:
+ Wrist bones
+ Carpal regions

Seeing the model focus on clinically relevant areas made the results feel more trustworthy.  
This step was important - especially in medical AI - because performance without interpretability is not enough.

#### What This Project Changed for Me

Before this project, I thought of machine learning models as interchangeable tools.

After this project, I started thinking in terms of:
+ Feature representation quality
+ Data regime limitations
+ Transfer learning as structured knowledge reuse
+ Bias and subgroup performance
+ Interpretability as a first-class requirement

It also taught me something subtle:

Deep learning isn’t just about building bigger models.
It’s about leveraging prior knowledge effectively.

#### What This Project Represents

This project wasn’t just about predicting bone age.

It represents:
+ Comparative modeling across paradigms
+ Hands-on medical image analysis
+ Classical ML vs Deep Learning evaluation
+ Transfer learning implementation
+ Error analysis and bias evaluation
+ Model interpretability via Grad-CAM

More than anything, it strengthened my intuition about why certain models outperform others - not just that they do.
