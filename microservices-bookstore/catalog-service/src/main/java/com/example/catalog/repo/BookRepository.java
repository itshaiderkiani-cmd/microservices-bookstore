package com.example.catalog.repo;

import com.example.catalog.model.Book;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface BookRepository extends MongoRepository<Book, String> { }
