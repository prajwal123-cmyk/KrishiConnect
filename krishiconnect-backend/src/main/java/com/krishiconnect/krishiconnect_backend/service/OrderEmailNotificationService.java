
package com.krishiconnect.krishiconnect_backend.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import org.springframework.transaction.event.TransactionPhase;
import org.springframework.transaction.event.TransactionalEventListener;

import com.krishiconnect.krishiconnect_backend.dto.OrderResponse;
import com.krishiconnect.krishiconnect_backend.event.OrderStatusChangedEvent;

@Service
public class OrderEmailNotificationService {

    private final JavaMailSender mailSender;

    @Value("${krishiconnect.notification.email}")
    private String notificationEmail;

    public OrderEmailNotificationService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    // Admin notification when a new order is placed
    @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
    public void sendOrderNotification(OrderResponse order) {

        try {
            SimpleMailMessage message = new SimpleMailMessage();

            message.setTo(notificationEmail);
            message.setSubject(
                    "New Order Received - KrishiConnect #" + order.getOrderId());

            message.setText(
                    "Hello,\n\n" +
                    "A new order has been placed on KrishiConnect.\n\n" +
                    "ORDER DETAILS\n" +
                    "Order ID: " + order.getOrderId() + "\n" +
                    "Customer Name: " + order.getCustomerName() + "\n" +
                    "Customer Email: " + order.getCustomerEmail() + "\n" +
                    "Customer Mobile: " + order.getCustomerMobile() + "\n" +
                    "Product: " + order.getProductName() + "\n" +
                    "Quantity: " + order.getQuantity() + " " + order.getUnit() + "\n" +
                    "Total Amount: Rs. " + order.getTotalAmount() + "\n" +
                    "Delivery Address: " + order.getDeliveryAddress() + "\n" +
                    "Farmer: " + order.getFarmerName() + "\n" +
                    "Order Status: " + order.getStatus() + "\n\n" +
                    "Thank you,\nKrishiConnect Team"
            );

            mailSender.send(message);

            System.out.println("Order notification email sent successfully!");

        } catch (Exception e) {
            System.err.println(
                    "Failed to send order notification email: " + e.getMessage());
        }
    }

    // Customer notification when farmer accepts or rejects an order
    @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
    public void sendOrderStatusEmail(OrderStatusChangedEvent event) {

        OrderResponse order = event.order();

        try {
            if (order.getCustomerEmail() == null ||
                    order.getCustomerEmail().isBlank()) {

                System.err.println("Customer email is missing for order: "
                        + order.getOrderId());
                return;
            }

            SimpleMailMessage message = new SimpleMailMessage();

            message.setTo(order.getCustomerEmail());

            if ("ACCEPTED".equalsIgnoreCase(order.getStatus())) {

                message.setSubject(
                        "Your Order Has Been Accepted - KrishiConnect #"
                                + order.getOrderId());

                message.setText(
                        "Hello " + order.getCustomerName() + ",\n\n" +
                        "Good news! Your order has been ACCEPTED by the farmer.\n\n" +
                        "ORDER DETAILS\n" +
                        "Order ID: " + order.getOrderId() + "\n" +
                        "Product: " + order.getProductName() + "\n" +
                        "Quantity: " + order.getQuantity() + " " + order.getUnit() + "\n" +
                        "Total Amount: Rs. " + order.getTotalAmount() + "\n" +
                        "Farmer: " + order.getFarmerName() + "\n" +
                        "Order Status: ACCEPTED\n\n" +
                        "Thank you for shopping with KrishiConnect!\n" +
                        "KrishiConnect Team"
                );

            } else if ("REJECTED".equalsIgnoreCase(order.getStatus())) {

                message.setSubject(
                        "Your Order Has Been Rejected - KrishiConnect #"
                                + order.getOrderId());

                message.setText(
                        "Hello " + order.getCustomerName() + ",\n\n" +
                        "We are sorry. Your order has been REJECTED by the farmer.\n\n" +
                        "ORDER DETAILS\n" +
                        "Order ID: " + order.getOrderId() + "\n" +
                        "Product: " + order.getProductName() + "\n" +
                        "Quantity: " + order.getQuantity() + " " + order.getUnit() + "\n" +
                        "Total Amount: Rs. " + order.getTotalAmount() + "\n" +
                        "Farmer: " + order.getFarmerName() + "\n" +
                        "Order Status: REJECTED\n\n" +
                        "Please visit KrishiConnect to explore other products.\n\n" +
                        "KrishiConnect Team"
                );

            } else {
                return;
            }

            mailSender.send(message);

            System.out.println(
                    "Customer order status email sent successfully for order: "
                            + order.getOrderId());

        } catch (Exception e) {
            System.err.println(
                    "Failed to send customer status email: " + e.getMessage());
        }
    }
}
