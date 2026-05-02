##   Stage 1

1. api/auth/:user_id : 
    request={
        jwt,
        password,
        session_id
    }

    if (success)
    response={
        status:200,
        success:true,
        user_id,
        "message":"Logged In Successfully",
        session_count: count
    }

    if incorrect password
    response={
        success:false,
        user_id,
        message:"Incorrect Password"
    }

    if session count limit exceeded
    response={
        success:false,
        user_id,
        message:"Session limit exceeded",
        session_count: count
    }

## Stage 2

PostgreSQl will be the right choice for storage of this data.

Reason:
- It is a relational DB, having features like primary key and foreign key, important for complex relations.
- As the other modules will be made, DB needs to be fast and scalable.
- PostgreSQL uses tree approach for entering and retrieval of data, which are executed by SQL queries.

Problems at high scale:
1. Quick Retrieval of data will be required
Solution: 
- Efficient, Optimal SQL queries to be written.
- DB design to be made efficient to handle high loads
- No redundancy, optimal DB design

2. Multiple requests will be made frequently
Solution:
- Redis caching can be applied on PostgreSQL for quick data retrieval and not hitting core DB frequently.
Redis and PostgreSQL to be synced.
- Rate limiting to be applied at frontend and also at server, so that single user cannot make many requests at an interval of time.
- Frontend caching also required. For example: User Profiles (non confidential details) can be stored in IndexedDB.

