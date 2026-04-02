let adoptions = [];

export const getAllAdoptions = (req, res) => {
    res.json(adoptions);
};

export const getAdoption = (req, res) => {
    const { aid } = req.params;
    const adoption = adoptions.find(a => a.id === aid);

    if (!adoption) return res.status(404).send('Not found');

    res.json(adoption);
};

export const createAdoption = (req, res) => {
    const { uid, pid } = req.params;

    const newAdoption = {
        id: Date.now().toString(),
        user: uid,
        pet: pid
    };

    adoptions.push(newAdoption);

    res.json(newAdoption);
};

export const deleteAdoption = (req, res) => {
    const { aid } = req.params;

    adoptions = adoptions.filter(a => a.id !== aid);

    res.json({ message: 'Deleted' });
};