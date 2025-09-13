# Springloaded Take Home Project

Thanks for taking the time to complete our take home assignment!

## Overview

This is a straightforward project which involves a form submission on a single page. The tech stack is setup to mimic what we prefer to develop web applications with at Springloaded:

- Laravel
- Inertia
- React
- TailwindCSS

The goal of this project is to complete the integration between the frontend and the backend for the form submission. Here's the current state of the repo:

- There's a React form being rendered at the root URL: `/` 
- The form doesn't do anything upon submission, no handlers have been setup
- There is no backend endpoint created yet

## Deliverable

The final deliverable should be a pull request on your private GitHub repo that clearly outlines your changes.

## Todo

- Add a backend endpoint to process the form submission. This endpoint should send an email with the details from the payload.
  - The `from` and `to` fields for the email are not important, you can hardcode `test@example.com`
  - The email subject and body should match the form subject and body
- Wire up the existing React form to the new backend endpoint using Inertia's form helper

When you've accomplished that functionality, consider what else would you do to make this a complete feature other than the specifics we outlined here. Anything missing?

## Setup

- `cp .env.example .env`
- `composer install`
- `npm install`
- `php artisan key:generate`
- Serve the site however you normally serve your Laravel apps (Valet, Artisan Serve, etc)

## screen recording
https://drive.google.com/file/d/1UV6dkSRM61mQqcttYt-4EqZY_A3b0_2s/view?usp=sharing
https://drive.google.com/file/d/1EnFfvmrPLZce1DPmWqo9I4mIqGl1KbW0/view?usp=sharing