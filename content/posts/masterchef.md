---
title: "masterchef kandigai- a recipe recommendation system"
date: "2025-04-01"
topics:
  - projects
  - dbms
---

### making use of dbms

MasterChef Kandigai is a DBMS project where we built an interactive recipe recommendation system using Flask, MySQL, and Bootstrap.

The goal was simple:
Given a set of ingredients selected by a user, suggest recipes that best match those inputs,efficiently and dynamically.
But the real focus of the project was on database design and query optimization rather than just building a web interface.

Most recipe platforms assume users search by dish name.
We wanted to flip that interaction:

“What can I cook with what I already have?”

This meant solving a non-trivial relational matching problem:
+ Users select multiple ingredients
+ Recipes contain multiple ingredients
+ We must rank recipes by match quality
+ Queries must remain efficient as data grows

### System Architecture

Frontend: Bootstrap
Backend: Flask
Database: MySQL

The system includes:
+ Ingredient selection interface
+ Dietary preference filtering
+ Personalized recommendation output
+ Feedback storage for users

We designed a relational schema including:
+ Users
+ Recipes
+ Ingredients
+ Recipe_Ingredients (junction table)
+ Feedback

The many-to-many relationship between recipes and ingredients was handled using a junction table.

We used:
+ Foreign keys for referential integrity
+ Indexing on ingredient IDs for faster lookups
+ Stored procedures to encapsulate recommendation logic

Now you might be wondering how the recommendation system works. It works by:
+ Counting how many selected ingredients match each recipe
+ Ranking recipes based on match percentage
+ Applying dietary filters dynamically
+ Returning top matches in real time

We used dynamic SQL queries to construct flexible matching logic based on user input.

## Project Demo

[![Watch the Demo](https://img.youtube.com/vi/pv6KX55c0W4/0.jpg)](https://www.youtube.com/watch?v=pv6KX55c0W4)