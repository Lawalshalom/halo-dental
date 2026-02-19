#!/bin/bash

# Create directories if they don't exist
mkdir -p public/images/services
mkdir -p public/images/testimonials
mkdir -p public/images/team
mkdir -p public/images/gallery
mkdir -p public/images/hero

# Services
curl -L -o public/images/services/consultation.jpg "https://loremflickr.com/800/600/dentist,consultation/all?random=1"
curl -L -o public/images/services/scaling.jpg "https://loremflickr.com/800/600/dentist,tools/all?random=2"
curl -L -o public/images/services/whitening.jpg "https://loremflickr.com/800/600/smile,white/all?random=3"
curl -L -o public/images/services/fillings.jpg "https://loremflickr.com/800/600/dentist,technician/all?random=4"

# Testimonials
curl -L -o public/images/testimonials/avatar1.jpg "https://loremflickr.com/200/200/man,business/all?random=5"
curl -L -o public/images/testimonials/avatar2.jpg "https://loremflickr.com/200/200/woman,professional/all?random=6"
curl -L -o public/images/testimonials/avatar3.jpg "https://loremflickr.com/200/200/man,smile/all?random=7"
curl -L -o public/images/testimonials/avatar4.jpg "https://loremflickr.com/200/200/woman,happy/all?random=8"
curl -L -o public/images/testimonials/avatar5.jpg "https://loremflickr.com/200/200/man,portrait/all?random=9"

# Team
curl -L -o public/images/team/dentist1.jpg "https://loremflickr.com/400/500/doctor,woman/all?random=10"
curl -L -o public/images/team/dentist2.jpg "https://loremflickr.com/400/500/dentist,woman/all?random=11"
curl -L -o public/images/team/dentist3.jpg "https://loremflickr.com/400/500/doctor,man/all?random=12"
curl -L -o public/images/team/dentist4.jpg "https://loremflickr.com/400/500/nurse,woman/all?random=13"

# Gallery (Downloading a subset to save time, repeating some styles but with random param)
for i in {1..4}; do
    curl -L -o public/images/gallery/scaling-$i.jpg "https://loremflickr.com/800/600/dentist,clinic/all?random=2$i"
done
for i in {1..4}; do
    curl -L -o public/images/gallery/whitening-$i.jpg "https://loremflickr.com/800/600/smile,teeth/all?random=3$i"
done
for i in {1..4}; do
    curl -L -o public/images/gallery/fillings-$i.jpg "https://loremflickr.com/800/600/dentist,macro/all?random=4$i"
done
for i in {1..4}; do
    curl -L -o public/images/gallery/consultation-$i.jpg "https://loremflickr.com/800/600/doctor,patient/all?random=5$i"
done
for i in {1..4}; do
    curl -L -o public/images/gallery/setup-$i.jpg "https://loremflickr.com/800/600/medical,equipment/all?random=6$i"
done

# Hero
curl -L -o public/images/hero/hero-bg.jpg "https://loremflickr.com/1920/1080/dentist,smile,bright/all?random=99"
