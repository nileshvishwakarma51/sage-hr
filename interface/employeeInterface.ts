interface Employees {
    Id: string;
    First_name: string;
    Last_name: string;
    Full_name: string;
    Display_name: string;
    Avatar_url: string;
    Date_of_birth: string; //ISODatestring
    Upcoming_birthday_date: string; //ISODatestring
    Email: string;
    Phone_number: string;
    Hire_date: string; //ISODatestring
    Start_date: string; //ISODatestring
    Termination_date: string;
    Tenure: string; //Shouldbeinyears
    Job: {
        Title: string;
        Description: string;
        Id: string;
    };
    Employments: {
        Effective_date: string;
        Salary: string;
        Employment_type: string; //ENUM:full_time,part_time
    };
}
