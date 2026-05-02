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