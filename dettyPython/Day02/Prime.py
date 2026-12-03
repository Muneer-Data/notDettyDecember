def is_prime(num):
    """Check if a number is prime."""
    if num <= 1:
        return False
    for chk in range(2, int(num**0.5) + 1):
        if num % chk == 0:
            return False
    return True