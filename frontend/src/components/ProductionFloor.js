import React, {useState, useEffect} from 'react';
import {
    AppBar,
    Toolbar,
    Typography,
    Menu,
    MenuItem,
    Card,
    CardContent,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Switch,
    FormControlLabel,
    Box,
    IconButton,
    Fab,
    Grid,
    Select,
    FormControl,
    InputLabel
} from '@mui/material';
import {
    Add as AddIcon,
    Edit as EditIcon,
    Settings as SettingsIcon
} from '@mui/icons-material';

// Mock data structure
const initialFloors = [
    {id: 1, name: 'Production Floor 1'},
    {id: 2, name: 'Assembly Line A'},
    {id: 3, name: 'Quality Control'}
];

const initialMachines = [
    {
        id: 1,
        name: 'CNC Machine 1',
        condition: 85,
        available: true,
        x: 100,
        y: 150,
        floorId: 1
    },
    {
        id: 2,
        name: 'Welding Robot',
        condition: 92,
        available: false,
        x: 300,
        y: 200,
        floorId: 1
    },
    {
        id: 3,
        name: 'Assembly Station',
        condition: 78,
        available: true,
        x: 500,
        y: 100,
        floorId: 2
    }
];

const ProductionFloor = () => {
    // State management
    const [machines, setMachines] = useState(initialMachines);
    const [floors, setFloors] = useState(initialFloors);
    const [currentFloor, setCurrentFloor] = useState(1);
    const [editMode, setEditMode] = useState(false);
    const [draggingMachine, setDraggingMachine] = useState(null);
    const [selectedMachine, setSelectedMachine] = useState(null);

    // Menu states
    const [anchorEl, setAnchorEl] = useState(null);
    const [addMenuAnchor, setAddMenuAnchor] = useState(null);

    // Dialog states
    const [addMachineDialog, setAddMachineDialog] = useState(false);
    const [editMachineDialog, setEditMachineDialog] = useState(false);

    // Form states
    const [newMachine, setNewMachine] = useState({
        name: '',
        condition: 100,
        available: true
    });

    // Filter machines for current floor
    const currentFloorMachines = machines.filter(machine => machine.floorId === currentFloor);

    // Event Handlers
    const handleAddMachine = () => {
        const newMachineObj = {
            ...newMachine,
            id: Date.now(),
            x: 100,
            y: 100,
            floorId: currentFloor
        };

        setMachines([...machines, newMachineObj]);
        setAddMachineDialog(false);
        setNewMachine({name: '', condition: 100, available: true});
        setEditMode(true); // Enter edit mode after adding
    };

    const handleUpdateMachine = () => {
        setMachines(machines.map(m =>
            m.id === selectedMachine.id ? selectedMachine : m
        ));
        setEditMachineDialog(false);
    };

    const handleMachineClick = (machine) => {
        if (editMode) return; // Don't open edit dialog while in edit mode for moving
        setSelectedMachine({...machine});
        setEditMachineDialog(true);
    };

    const handleDragStart = (e, machine) => {
        if (!editMode) return;
        setDraggingMachine(machine);
        e.dataTransfer.setData('text/plain', ''); // Required for drag and drop
    };

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const handleDrop = (e) => {
        e.preventDefault();
        if (!draggingMachine || !editMode) return;

        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        setMachines(machines.map(machine =>
            machine.id === draggingMachine.id
                ? {...machine, x, y}
                : machine
        ));

        setDraggingMachine(null);
    };

    // Render machine cards
    const renderMachines = () => {
        return currentFloorMachines.map(machine => (
            <Card
                key={machine.id}
                sx={{
                    position: 'absolute',
                    left: machine.x,
                    top: machine.y,
                    width: 150,
                    cursor: editMode ? 'move' : 'pointer',
                    border: editMode ? '2px dashed #1976d2' : '1px solid #ddd',
                    backgroundColor: machine.available ? '#f8fffe' : '#fff8f8',
                    '&:hover': {
                        boxShadow: 3,
                        transform: 'scale(1.02)',
                        transition: 'all 0.2s'
                    },
                    opacity: draggingMachine?.id === machine.id ? 0.5 : 1
                }}
                onClick={() => handleMachineClick(machine)}
                draggable={editMode}
                onDragStart={(e) => handleDragStart(e, machine)}
            >
                <CardContent sx={{p: 2, '&:last-child': {pb: 2}}}>
                    <Typography variant="h6" component="div" fontSize="1rem">
                        {machine.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Condition: {machine.condition}%
                    </Typography>
                    <Typography
                        variant="body2"
                        color={machine.available ? 'success.main' : 'error.main'}
                    >
                        {machine.available ? 'Available' : 'Unavailable'}
                    </Typography>
                    {editMode && (
                        <Box sx={{display: 'flex', justifyContent: 'center', mt: 1}}>
                            <EditIcon color="action" fontSize="small"/>
                        </Box>
                    )}
                </CardContent>
            </Card>
        ));
    };

    return (
        <Box sx={{flexGrow: 1, height: '100vh', display: 'flex', flexDirection: 'column'}}>
            {/* Top App Bar */}
            <AppBar position="static">
                <Toolbar>
                    <Typography variant="h6" component="div" sx={{flexGrow: 1}}>
                        Production Floor Management
                    </Typography>

                    <IconButton
                        color="inherit"
                        onClick={(e) => setAnchorEl(e.currentTarget)}
                    >
                        <SettingsIcon/>
                    </IconButton>

                    <Menu
                        anchorEl={anchorEl}
                        open={Boolean(anchorEl)}
                        onClose={() => setAnchorEl(null)}
                    >
                        <MenuItem onClick={() => {
                            setEditMode(!editMode);
                            setAnchorEl(null);
                        }}>
                            {editMode ? 'Exit Edit Mode' : 'Enter Edit Mode'}
                        </MenuItem>
                    </Menu>
                </Toolbar>
            </AppBar>

            {/* Main Content - Production Floor */}
            <Box
                sx={{
                    flexGrow: 1,
                    position: 'relative',
                    backgroundColor: '#f5f5f5',
                    overflow: 'auto',
                    backgroundImage: 'linear-gradient(#e0e0e0 1px, transparent 1px), linear-gradient(90deg, #e0e0e0 1px, transparent 1px)',
                    backgroundSize: '50px 50px'
                }}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
            >
                {renderMachines()}
            </Box>

            {/* Bottom Controls */}
            <Box sx={{p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <Button
                    variant="contained"
                    startIcon={<AddIcon/>}
                    onClick={(e) => setAddMenuAnchor(e.currentTarget)}
                >
                    Add Machine
                </Button>

                <FormControl sx={{minWidth: 200}}>
                    <InputLabel>Select Floor</InputLabel>
                    <Select
                        value={currentFloor}
                        label="Select Floor"
                        onChange={(e) => setCurrentFloor(e.target.value)}
                    >
                        {floors.map(floor => (
                            <MenuItem key={floor.id} value={floor.id}>
                                {floor.name}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </Box>

            {/* Add Machine Menu */}
            <Menu
                anchorEl={addMenuAnchor}
                open={Boolean(addMenuAnchor)}
                onClose={() => setAddMenuAnchor(null)}
            >
                <MenuItem onClick={() => {
                    setAddMachineDialog(true);
                    setAddMenuAnchor(null);
                }}>
                    Add New Machine
                </MenuItem>
                <MenuItem onClick={() => setAddMenuAnchor(null)}>
                    Future Option 1
                </MenuItem>
                <MenuItem onClick={() => setAddMenuAnchor(null)}>
                    Future Option 2
                </MenuItem>
            </Menu>

            {/* Add Machine Dialog */}
            <Dialog open={addMachineDialog} onClose={() => setAddMachineDialog(false)} maxWidth="sm" fullWidth>
                <DialogTitle>Add New Machine</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Machine Name"
                        fullWidth
                        variant="outlined"
                        value={newMachine.name}
                        onChange={(e) => setNewMachine({...newMachine, name: e.target.value})}
                        sx={{mb: 2}}
                    />
                    <TextField
                        margin="dense"
                        label="Condition (1-100)"
                        type="number"
                        fullWidth
                        variant="outlined"
                        value={newMachine.condition}
                        onChange={(e) => {
                            const value = Math.min(100, Math.max(1, parseInt(e.target.value) || 1));
                            setNewMachine({...newMachine, condition: value});
                        }}
                        inputProps={{min: 1, max: 100}}
                    />
                    <FormControlLabel
                        control={
                            <Switch
                                checked={newMachine.available}
                                onChange={(e) => setNewMachine({...newMachine, available: e.target.checked})}
                            />
                        }
                        label="Available"
                        sx={{mt: 2}}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setAddMachineDialog(false)}>Cancel</Button>
                    <Button
                        onClick={handleAddMachine}
                        variant="contained"
                        disabled={!newMachine.name.trim()}
                    >
                        Add Machine
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Edit Machine Dialog */}
            <Dialog open={editMachineDialog} onClose={() => setEditMachineDialog(false)} maxWidth="sm" fullWidth>
                <DialogTitle>Edit Machine</DialogTitle>
                <DialogContent>
                    <TextField
                        margin="dense"
                        label="Machine Name"
                        fullWidth
                        variant="outlined"
                        value={selectedMachine?.name || ''}
                        onChange={(e) => setSelectedMachine({...selectedMachine, name: e.target.value})}
                        sx={{mb: 2}}
                    />
                    <TextField
                        margin="dense"
                        label="Condition (1-100)"
                        type="number"
                        fullWidth
                        variant="outlined"
                        value={selectedMachine?.condition || 100}
                        onChange={(e) => {
                            const value = Math.min(100, Math.max(1, parseInt(e.target.value) || 1));
                            setSelectedMachine({...selectedMachine, condition: value});
                        }}
                        inputProps={{min: 1, max: 100}}
                    />
                    <FormControlLabel
                        control={
                            <Switch
                                checked={selectedMachine?.available || false}
                                onChange={(e) => setSelectedMachine({...selectedMachine, available: e.target.checked})}
                            />
                        }
                        label="Available"
                        sx={{mt: 2}}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setEditMachineDialog(false)}>Cancel</Button>
                    <Button onClick={handleUpdateMachine} variant="contained">
                        Save Changes
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Edit Mode Indicator */}
            {editMode && (
                <Fab
                    color="primary"
                    aria-label="edit-mode"
                    sx={{
                        position: 'fixed',
                        bottom: 16,
                        right: 16,
                    }}
                >
                    <EditIcon/>
                </Fab>
            )}
        </Box>
    );
};

export default ProductionFloor;