-- Database Schema for LLM Document Processing System
-- SQLite schema for storing query history, user data, and document metadata

-- Users table for authentication
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username VARCHAR(80) UNIQUE NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE
);

-- Documents table for uploaded files
CREATE TABLE IF NOT EXISTS documents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    filename VARCHAR(255) NOT NULL,
    original_filename VARCHAR(255) NOT NULL,
    file_type VARCHAR(50) NOT NULL,
    file_size INTEGER NOT NULL,
    upload_path VARCHAR(500) NOT NULL,
    processing_status VARCHAR(50) DEFAULT 'pending',
    chunks_count INTEGER DEFAULT 0,
    clauses_count INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    processed_at TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);

-- Document chunks for vector storage metadata
CREATE TABLE IF NOT EXISTS document_chunks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    document_id INTEGER NOT NULL,
    chunk_index INTEGER NOT NULL,
    chunk_text TEXT NOT NULL,
    chunk_embedding_id VARCHAR(100), -- Pinecone vector ID
    metadata JSON, -- Store clause info, page numbers, etc.
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (document_id) REFERENCES documents (id) ON DELETE CASCADE
);

-- Query history table
CREATE TABLE IF NOT EXISTS query_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    query_text TEXT NOT NULL,
    extracted_entities JSON, -- Store extracted entities as JSON
    decision VARCHAR(50) NOT NULL,
    decision_amount VARCHAR(50),
    confidence_score REAL NOT NULL,
    justification TEXT,
    processing_time_ms INTEGER,
    documents_used JSON, -- Array of document IDs used
    references_found JSON, -- Array of clause references
    search_results JSON, -- Semantic search results
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);

-- Extracted entities table (normalized)
CREATE TABLE IF NOT EXISTS extracted_entities (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    query_id INTEGER NOT NULL,
    entity_type VARCHAR(50) NOT NULL, -- age, gender, procedure, location, etc.
    entity_value VARCHAR(255) NOT NULL,
    confidence_score REAL,
    extraction_method VARCHAR(100), -- Which model/method was used
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (query_id) REFERENCES query_history (id) ON DELETE CASCADE
);

-- Document clauses table for structured clause storage
CREATE TABLE IF NOT EXISTS document_clauses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    document_id INTEGER NOT NULL,
    clause_number VARCHAR(50) NOT NULL,
    clause_title VARCHAR(255),
    clause_text TEXT NOT NULL,
    clause_type VARCHAR(100), -- coverage, exclusion, waiting_period, etc.
    page_number INTEGER,
    section VARCHAR(100),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (document_id) REFERENCES documents (id) ON DELETE CASCADE
);

-- System logs for monitoring and debugging
CREATE TABLE IF NOT EXISTS system_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    log_level VARCHAR(20) NOT NULL, -- INFO, WARNING, ERROR, DEBUG
    component VARCHAR(100) NOT NULL, -- document_processor, entity_extractor, etc.
    message TEXT NOT NULL,
    user_id INTEGER,
    query_id INTEGER,
    additional_data JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE SET NULL,
    FOREIGN KEY (query_id) REFERENCES query_history (id) ON DELETE SET NULL
);

-- Performance metrics table
CREATE TABLE IF NOT EXISTS performance_metrics (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    metric_name VARCHAR(100) NOT NULL,
    metric_value REAL NOT NULL,
    metric_unit VARCHAR(50),
    component VARCHAR(100),
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_documents_user_id ON documents(user_id);
CREATE INDEX IF NOT EXISTS idx_documents_processing_status ON documents(processing_status);
CREATE INDEX IF NOT EXISTS idx_query_history_user_id ON query_history(user_id);
CREATE INDEX IF NOT EXISTS idx_query_history_created_at ON query_history(created_at);
CREATE INDEX IF NOT EXISTS idx_query_history_decision ON query_history(decision);
CREATE INDEX IF NOT EXISTS idx_document_chunks_document_id ON document_chunks(document_id);
CREATE INDEX IF NOT EXISTS idx_document_clauses_document_id ON document_clauses(document_id);
CREATE INDEX IF NOT EXISTS idx_document_clauses_clause_number ON document_clauses(clause_number);
CREATE INDEX IF NOT EXISTS idx_extracted_entities_query_id ON extracted_entities(query_id);
CREATE INDEX IF NOT EXISTS idx_extracted_entities_type ON extracted_entities(entity_type);
CREATE INDEX IF NOT EXISTS idx_system_logs_created_at ON system_logs(created_at);
CREATE INDEX IF NOT EXISTS idx_system_logs_log_level ON system_logs(log_level);

-- Insert sample data for testing
INSERT OR IGNORE INTO users (username, email, password_hash) VALUES 
('admin', 'admin@example.com', 'hashed_password_here'),
('demo_user', 'demo@example.com', 'hashed_password_here');

-- Insert sample document
INSERT OR IGNORE INTO documents (user_id, filename, original_filename, file_type, file_size, upload_path, processing_status, chunks_count, clauses_count, processed_at) VALUES 
(1, 'health_policy_001.pdf', 'Health Insurance Policy.pdf', 'application/pdf', 2048576, '/uploads/health_policy_001.pdf', 'completed', 156, 47, CURRENT_TIMESTAMP);

-- Insert sample clauses
INSERT OR IGNORE INTO document_clauses (document_id, clause_number, clause_title, clause_text, clause_type, page_number, section) VALUES 
(1, '4.2(a)', 'Knee Surgery Coverage', 'Any knee surgery post 2 months of policy inception is covered up to ₹50,000.', 'coverage', 12, 'Surgical Benefits'),
(1, '2.1(b)', 'Hospital Coverage', 'Coverage applies to all surgical procedures performed in approved hospitals.', 'coverage', 5, 'Eligibility'),
(1, '5.3', 'Geographic Restrictions', 'Geographic restrictions do not apply within India for emergency procedures.', 'coverage', 18, 'Geographic Coverage');

-- Insert sample query history
INSERT OR IGNORE INTO query_history (user_id, query_text, extracted_entities, decision, decision_amount, confidence_score, justification, processing_time_ms, documents_used, references_found) VALUES 
(1, '46-year-old male, knee surgery in Pune, 3-month-old insurance policy', 
 '{"age": "46", "gender": "male", "procedure": "knee surgery", "location": "Pune", "policy_duration": "3-month"}',
 'Approved', '₹50,000', 0.94, 'Based on policy clause 4.2(a), knee surgeries are covered for policies older than 2 months.', 2300,
 '[1]', '[{"clause": "4.2(a)", "document": "Health Insurance Policy.pdf"}]');

-- Create views for common queries
CREATE VIEW IF NOT EXISTS user_query_stats AS
SELECT 
    u.username,
    COUNT(qh.id) as total_queries,
    SUM(CASE WHEN qh.decision = 'Approved' THEN 1 ELSE 0 END) as approved_queries,
    SUM(CASE WHEN qh.decision = 'Rejected' THEN 1 ELSE 0 END) as rejected_queries,
    AVG(qh.confidence_score) as avg_confidence,
    AVG(qh.processing_time_ms) as avg_processing_time
FROM users u
LEFT JOIN query_history qh ON u.id = qh.user_id
GROUP BY u.id, u.username;

CREATE VIEW IF NOT EXISTS document_usage_stats AS
SELECT 
    d.original_filename,
    d.chunks_count,
    d.clauses_count,
    COUNT(DISTINCT qh.id) as queries_using_document,
    AVG(qh.confidence_score) as avg_confidence_when_used
FROM documents d
LEFT JOIN query_history qh ON JSON_EXTRACT(qh.documents_used, '$[0]') = d.id
GROUP BY d.id, d.original_filename;

PRAGMA foreign_keys = ON;
