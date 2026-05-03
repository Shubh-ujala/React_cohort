import React from 'react'
const ROLES = ['Frontend','Backend','AI Engineer']
import { useForm } from "react-hook-form"

const HookForm = () => {
    const {
        register,
        handleSubmit,
        formState:{errors,isSubmitSuccessful, isSubmitting},
        getValues
    } = useForm({defaultValues:{name:'shubh'} , mode:"onTouched"})

    function submit(data){
        return new Promise((res)=> console.log("submitted",data));
    }

    if(isSubmitSuccessful){
        return(
            <div>
                <h1>form submitted successfully!</h1>
            </div>
        )
    }

  return (
    <div>
      <form onSubmit={handleSubmit(submit)}>
        <label >Full Name 
            <input {...register('name',{required:"Name is required"})}/>
            {errors.name && <span>{errors.name.message}</span>}
        </label>
        <label >Email 
            <input {...register('email',{required:'email is required'})}/>
        </label>
        <button type="submit" disabled={isSubmitting}>{isSubmitting? 'Submitting..':'submit'}</button>
      </form>
    </div>
  )
}

export default HookForm
