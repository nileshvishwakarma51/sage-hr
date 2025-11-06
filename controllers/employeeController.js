const { fetchData } = require('../services/callSageHR')
const { API_URL, API_URL_ID } = require('../constants')
const { DateTime } = require('luxon');
const dateFormat = "yyyy-MM-dd";

function getUpcomingBirthday(dobString) {
    if(!dobString) return null
    const birthDate = DateTime.fromFormat(dobString, dateFormat);
    const now = DateTime.now();

    let upcomingBirthday = birthDate.set({ year: now.year });

    if (upcomingBirthday < now) {
        upcomingBirthday = upcomingBirthday.plus({ years: 1 });
    }

    return upcomingBirthday.toISODate();
}

function getISODate(dateString) {
 if(!dateString) return null
    const dt = DateTime.fromFormat(dateString, dateFormat);

    return dt.toISODate();
}

function getEmployeeType(type) {

    let employeeTypes = ["Full time", "Part time"]
    if (type === employeeTypes[0]) return 'full_time'
    if (type === employeeTypes[1]) return 'part_time'

    return null
}

function mapEmployeeRecord(employeeRecord) {
    const dob = employeeRecord?.date_of_birth;
    const nextBirthday = getUpcomingBirthday(dob);


    return {
        Id: employeeRecord?.id,
        First_name: employeeRecord?.first_name,
        Last_name: employeeRecord?.last_name,
        Full_name: `${employeeRecord?.first_name} ${employeeRecord?.last_name}`,
        Display_name: `${employeeRecord?.first_name}`,
        Avatar_url: employeeRecord?.picture_url,
        Date_of_birth: getISODate(dob), //ISODatestring
        Upcoming_birthday_date: nextBirthday, //ISODatestring
        Email: employeeRecord?.email,
        Phone_number: employeeRecord?.mobile_phone,
        Hire_date: getISODate(employeeRecord?.employment_status_history?.[0]?.start_date), //ISODatestring
        Start_date: getISODate(employeeRecord?.employment_start_date), //ISODatestring
        Termination_date: getISODate(employeeRecord?.employment_status_history?.[0]?.end_date),
        Tenure: null, //Shouldbeinyears //////////////
        Job: {
            Title: employeeRecord?.position_history?.[0]?.position_name,
            Description: employeeRecord?.position_history?.[0]?.position_name,
            Id: employeeRecord?.position_history?.[0]?.position_id,
        },
        Employments: {
            Effective_date: getISODate(employeeRecord?.employment_status_history?.[0]?.start_date),
            Salary: employeeRecord?.id,
            Employment_type: getEmployeeType(employeeRecord?.employment_status_history?.[0]?.employment_statu_name), //ENUM:full_time,part_time}
        }
    }
}

// Get all employees
exports.getAllemployees = async (req, res) => {
    try {
        // const { page = 1, limit = 10 } = req.query;
        // const offset = (page - 1) * limit;

        const employees = await fetchData(API_URL)

        let repsonse = employees?.data?.map((employeeRecord) => {
            return mapEmployeeRecord(employeeRecord)
        })

        console.log('repsonse', repsonse);
        res.status(200).json(repsonse);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get a single employee by ID
exports.getemployeeById = async (req, res) => {
    try {
        const { id} = req.params;
        console.log(id);
        let fetchById = API_URL_ID.replace('[id]',id)
        console.log('fetchById',fetchById);
        const employees = await fetchData(fetchById)
        console.log('employees',employees);
        let repsonse =  mapEmployeeRecord(employees?.data)

        console.log('repsonse', repsonse);
        res.status(200).json(repsonse);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};