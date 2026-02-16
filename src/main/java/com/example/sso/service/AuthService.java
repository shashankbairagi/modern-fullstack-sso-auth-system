package com.example.sso.service;

import com.example.sso.model.User;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.UUID;

@Service
public class AuthService {

    // Fake database
    private HashMap<String, User> users = new HashMap<>();

    // token -> username
    private HashMap<String, String> sessions = new HashMap<>();

    public String signup(User user) {

        if (users.containsKey(user.getUsername())) {
            return "User already exists";
        }

        users.put(user.getUsername(), user);

        return "Signup successful";
    }

    public String login(User user) {

        User stored = users.get(user.getUsername());

        if (stored == null ||
            !stored.getPassword().equals(user.getPassword())) {

            return "Invalid credentials";
        }

        // Generate simple token
        String token = UUID.randomUUID().toString();

        sessions.put(token, user.getUsername());

        return token;
    }

    public boolean validateToken(String token) {
        return sessions.containsKey(token);
    }
}
