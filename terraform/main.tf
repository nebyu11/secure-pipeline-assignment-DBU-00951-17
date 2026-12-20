# terraform/main.tf — Intentional Misconfigurations (Part 2 - Deliverable 3)
resource "aws_s3_bucket" "data" {
  bucket = "dbu-00951-17-vulnerable-data"
}

resource "aws_s3_bucket_acl" "data" {
  bucket = aws_s3_bucket.data.id
  acl    = "public-read" # CRITICAL: CKV_AWS_20
}

resource "aws_iam_policy" "admin" {
  name = "too-much-power"
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect   = "Allow"
      Action   = "*"   # CRITICAL: CKV_AWS_1
      Resource = "*"
    }]
  })
}

resource "aws_security_group" "web" {
  name = "web-sg"
  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"] # CRITICAL: CKV_AWS_24
  }
}
