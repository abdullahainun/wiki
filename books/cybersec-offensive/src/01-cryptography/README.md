# Modul 1: Cryptography Attacks

Dalam CTF maupun audit keamanan, celah kriptografi jarang berasal dari algoritma modern yang "patah", melainkan dari **implementasi yang keliru**: penggunaan mode blok yang salah, *nonce* yang dipakai ulang, parameter bilangan prima yang lemah, atau pembangkit bilangan acak (*PRNG*) yang dapat diprediksi.

## Daftar Materi

1. **[1.1 Classical Ciphers, XOR, & Length Extension Attack](./01-classical-xor-dan-hashing.md)** — Caesar, Vigenere, Atbash, Affine, Substitution, sifat reversibel XOR, dan serangan *length extension* pada MD5/SHA-1/SHA-256.
2. **[1.2 Serangan pada AES Modes (ECB, CBC, CTR, GCM, OFB/CFB)](./02-aes-block-cipher-modes.md)** — ECB Cut-and-Paste & Oracle, CBC Bit-Flipping & Padding Oracle, serta *Nonce Reuse* pada CTR/OFB/GCM.
3. **[1.3 Serangan pada RSA, ECC (Smart's Attack), & Signatures (DSA/ECDSA)](./03-rsa-ecc-dan-signatures.md)** — Hastad Broadcast, Common Modulus, Twin Prime, Multi-prime RSA, Smart's Attack pada kurva anomali, dan *nonce reuse* pada ECDSA/DSA.
4. **[1.4 Attack on PRNG (LCG, Mersenne Twister, & LFSR)](./04-prng-lcg-mt-dan-lfsr.md)** — Memulihkan *state* internal dan memprediksi output berikutnya dari pembangkit bilangan acak non-kriptografis.
