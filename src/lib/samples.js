export const SAMPLES = [
 { db: 'mysql', title: 'Checkout deadlock', error: 'ERROR 1213 (40001): Deadlock found when trying to get lock; try restarting transaction' },
 { db: 'postgres', title: 'Signup duplicate', error: 'ERROR: 23505: duplicate key value violates unique constraint "users_email_key"\nDETAIL: Key (email)=(sam@example.com) already exists.' },
 { db: 'sqlserver', title: 'Full transaction log', error: "Msg 9002, Level 17, State 2: The transaction log for database 'Sales' is full due to 'LOG_BACKUP'." },
 { db: 'postgres', title: 'Pool exhaustion', error: 'FATAL: sorry, too many clients already' },
 { db: 'mysql', title: 'Reporting login', error: "ERROR 1045 (28000): Access denied for user 'report'@'10.0.2.14' (using password: YES)" },
 { db: 'sqlserver', title: 'Missing table after release', error: "Msg 208, Level 16, State 1: Invalid object name 'dbo.OrderArchive'." },
]
