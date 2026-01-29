# Deployment Guide

## Docker Deployment

1. Build the image:
   ```bash
   docker build -t enat-system .
   ```

2. Run the container:
   ```bash
   docker run -p 5000:5000 enat-system
   ```

## Cloud Deployment

See specific guides for AWS, Azure, or GCP deployment.
