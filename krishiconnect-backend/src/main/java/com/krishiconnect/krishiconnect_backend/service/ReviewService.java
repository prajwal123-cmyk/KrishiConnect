
package com.krishiconnect.krishiconnect_backend.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.krishiconnect.krishiconnect_backend.dto.ReviewRequest;
import com.krishiconnect.krishiconnect_backend.dto.ReviewResponse;
import com.krishiconnect.krishiconnect_backend.entity.Customer;
import com.krishiconnect.krishiconnect_backend.entity.Product;
import com.krishiconnect.krishiconnect_backend.entity.Review;
import com.krishiconnect.krishiconnect_backend.repository.CustomerRepository;
import com.krishiconnect.krishiconnect_backend.repository.ProductRepository;
import com.krishiconnect.krishiconnect_backend.repository.ReviewRepository;

@Service
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final ProductRepository productRepository;
    private final CustomerRepository customerRepository;

    public ReviewService(
            ReviewRepository reviewRepository,
            ProductRepository productRepository,
            CustomerRepository customerRepository) {

        this.reviewRepository = reviewRepository;
        this.productRepository = productRepository;
        this.customerRepository = customerRepository;
    }

    // Find logged-in customer using JWT email
    private Customer findCustomerByEmail(String email) {

        return customerRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() ->
                        new RuntimeException("Customer not found"));
    }

    // Convert Review entity into safe response DTO
    private ReviewResponse convertToResponse(Review review) {

        return new ReviewResponse(
                review.getId(),
                review.getProduct().getId(),
                review.getCustomer().getId(),
                review.getCustomer().getFullName(),
                review.getRating(),
                review.getComment(),
                review.getCreatedAt(),
                review.getUpdatedAt()
        );
    }

    // Get all reviews of a product
    @Transactional(readOnly = true)
    public List<ReviewResponse> getProductReviews(Long productId) {

        if (!productRepository.existsById(productId)) {
            throw new RuntimeException("Product not found");
        }

        return reviewRepository
                .findByProduct_IdOrderByCreatedAtDesc(productId)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Add a review
    @Transactional
    public ReviewResponse addReview(
            Long productId,
            ReviewRequest request,
            String customerEmail) {

        Customer customer = findCustomerByEmail(customerEmail);

        Product product = productRepository.findById(productId)
                .orElseThrow(() ->
                        new RuntimeException("Product not found"));

        if (reviewRepository.existsByCustomer_IdAndProduct_Id(
                customer.getId(), productId)) {

            throw new RuntimeException(
                    "You have already reviewed this product");
        }

        Review review = new Review();
        review.setProduct(product);
        review.setCustomer(customer);
        review.setRating(request.getRating());
        review.setComment(request.getComment());

        Review savedReview = reviewRepository.save(review);

        return convertToResponse(savedReview);
    }

    // Update own review
    @Transactional
    public ReviewResponse updateReview(
            Long reviewId,
            ReviewRequest request,
            String customerEmail) {

        Customer customer = findCustomerByEmail(customerEmail);

        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() ->
                        new RuntimeException("Review not found"));

        if (!review.getCustomer().getId().equals(customer.getId())) {
            throw new RuntimeException(
                    "You are not authorized to update this review");
        }

        review.setRating(request.getRating());
        review.setComment(request.getComment());

        Review updatedReview = reviewRepository.save(review);

        return convertToResponse(updatedReview);
    }

    // Delete own review
    @Transactional
    public void deleteReview(
            Long reviewId,
            String customerEmail) {

        Customer customer = findCustomerByEmail(customerEmail);

        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() ->
                        new RuntimeException("Review not found"));

        if (!review.getCustomer().getId().equals(customer.getId())) {
            throw new RuntimeException(
                    "You are not authorized to delete this review");
        }

        reviewRepository.delete(review);
    }
}
