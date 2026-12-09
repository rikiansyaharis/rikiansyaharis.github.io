const profile = `${import.meta.env.BASE_URL}images/Profil.png`;
const cvUrl = `${import.meta.env.BASE_URL}doc/CV-Rikiansyah-Aris-Kurniawan.pdf`;

const url = `${import.meta.env.BASE_URL}`;

export const getUser = async () => {
    try {
        const res = await fetch(`${url}json/user.json`);
        if (!res.ok) {
            throw new Error("Failed to fetch user data");
        }
        const user = await res.json();
       
        return {
            ...user,
            photo: profile,
            cvUrl: cvUrl,
        };
    } catch (error) {
        console.log(error);
        throw error;
    }
}


export const getSocialMedia = async () => {
    try {
        const res = await fetch(`${url}json/socialMedia.json`);
        if (!res.ok) {
            throw new Error("Failed to fetch social links");
        }

        const socialLinks = await res.json();

        return socialLinks;
    } catch (error) {
        console.log(error);
        throw error;
    }
}



export const getExperience = async () => {
    try {

        const res = await fetch(`${url}json/experience.json`);

        if(!res.ok) {
            throw new Error("Failed to fetch experience data");
        }

        const experienceData = await res.json();
        return experienceData;
    } catch(error) {
        console.log(error);
        throw error;
    }
}

export const getEducation = async () => {
    try {
        const res = await fetch(`${url}json/education.json`);
        if (!res.ok) {
            throw new Error("Failed to fetch education data");
        }
        const educationData = await res.json();
        return educationData;
    } catch(error) {
        console.log(error);
        throw error;
    }
}

export const getSkill = async () => {
    try {
        const res = await fetch(`${url}json/skills.json`);
        if (!res.ok) {
            throw new Error("Failed to fetch skill data");
        }
        const skillData = await res.json();
        return skillData;
    } catch(error) {
        console.log(error);
        throw error;
    }
}