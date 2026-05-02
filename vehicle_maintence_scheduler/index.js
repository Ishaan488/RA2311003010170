import Log from '../logging_middleware/index.js';
import express from 'express';
const app = express();
app.get('/schedule', async (req, res) => {
    try {const scheduleResult = await scheduler();
        res.json(scheduleResult);
    } catch (error) {
        res.status(500).json({ error: 'Failed to schedule vehicles' });
        Log("backend", "error", "handler", "Failed to schedule vehicles");
    }
});
app.listen(3000, () => {
    console.log('Scheduler on port 3000');
});
async function fetchDepotData() {
    try {
        const response = await fetch('http://20.207.122.201/evaluation-service/depots');
        if (response.status != 200) {
            throw new Error('Failed to fetch depot details');
        }
        const depotDetails = await response.json();
        return depotDetails;
    } catch (error) {
        Log("backend", 'error', 'handler', 'Failed to fetch depot details');
        throw error;
    }
}
async function fetchVehicleData() {
    try {
        const response = await fetch('http://20.207.122.201/evaluation-service/vehicles');
        if (response.status != 200) {
            throw new Error('Failed to fetch vehicle details');
        }
        const vehicleDetails = await response.json();
        return vehicleDetails;
    } catch (error) {
        Log("backend", "error", "handler", "Failed to fetch vehicle details");
        throw error;
    }
}

async function scheduler() {
    try {
        const depots = await fetchDepotData();
        const vehicles = await fetchVehicleData();
        const mechanicHours = depots[0].MechanicHours;
        //sorted in decreasing order of impact
        for (let i = 0; i < vehicles.length - 1; i++) {
            for (let j = 0; j < vehicles.length - 1 - i; j++) {
                if (vehicles[j].Impact < vehicles[j + 1].Impact) {
                    [vehicles[j], vehicles[j + 1]] = [vehicles[j + 1], vehicles[j]];
                }
            }
        }

        let totalImpactScore = 0;
        const schedule = {};
        for (const vehicle of vehicles) {
            if (vehicle.Duration <= mechanicHours) {
                totalImpactScore += vehicle.Impact;
                mechanicHours -= vehicle.Duration;
                if (!schedule[depots[0].ID]) {
                    schedule[depots[0].ID] = [];
                }
                schedule[depots[0].ID].push(vehicle.TaskID);
            }
        }
        return { totalImpactScore, schedule };

    } catch (error) {
        Log("backend", "error", "handler", "Failed to schedule vehicles");
        throw error;
    }
}