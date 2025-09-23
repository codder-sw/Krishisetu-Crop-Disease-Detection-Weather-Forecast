document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const uploadBox = document.getElementById('upload-box');
    const imageUpload = document.getElementById('image-upload');
    const analyzeBtn = document.getElementById('analyze-btn');
    const resultPlaceholder = document.getElementById('result-placeholder');
    const resultContent = document.getElementById('result-content');
    const previewImage = document.getElementById('preview-image');
    const diseaseName = document.getElementById('disease-name');
    const diseaseConfidence = document.getElementById('disease-confidence');
    const cropTypeResult = document.getElementById('crop-type-result');
    const diseaseSymptoms = document.getElementById('disease-symptoms');
    const treatmentList = document.getElementById('treatment-list');
    const preventionList = document.getElementById('prevention-list');

    // Mock disease database (in a real app, this would come from an API)
    const diseaseDatabase = {
        soybean: [
            {
                name: "Soybean Rust",
                symptoms: "Yellow spots on the upper leaves that turn into reddish-brown pustules on the underside.",
                treatment: [
                    "Apply fungicides like azoxystrobin or pyraclostrobin.",
                    "Ensure proper air circulation to reduce humidity.",
                    "Remove and dispose of infected plant residue."
                ],
                prevention: [
                    "Plant rust-resistant soybean varieties.",
                    "Monitor fields regularly for early signs.",
                    "Avoid overhead irrigation in late afternoon."
                ]
            }
        ],
        wheat: [
            {
                name: "Wheat Rust",
                symptoms: "Reddish-brown pustules on leaves and stems that can spread quickly",
                treatment: [
                    "Apply fungicides containing propiconazole or tebuconazole",
                    "Remove and destroy infected plants",
                    "Plant resistant varieties in future seasons"
                ],
                prevention: [
                    "Practice crop rotation with non-host crops",
                    "Avoid excessive nitrogen fertilization",
                    "Plant resistant varieties when available"
                ]
            },
            {
                name: "Powdery Mildew",
                symptoms: "White powdery spots on leaves that may turn yellow and die",
                treatment: [
                    "Apply sulfur-based fungicides",
                    "Improve air circulation around plants",
                    "Remove severely infected leaves"
                ],
                prevention: [
                    "Avoid dense planting",
                    "Water plants at the base to keep foliage dry",
                    "Choose resistant varieties"
                ]
            }
        ],
        maize: [
            {
                name: "Maize Stunt Disease",
                symptoms: "Significant stunting of the plant, yellowing of leaves, and a bushy appearance.",
                treatment: [
                    "Control the insect vectors (leafhoppers) that transmit the virus.",
                    "Remove and destroy infected plants immediately.",
                    "Use certified disease-free seeds."
                ],
                prevention: [
                    "Use resistant maize varieties.",
                    "Plant maize in areas with low leafhopper populations.",
                    "Apply insecticides to control the insect vectors."
                ]
            }
        ],
        rice: [
            {
                name: "Rice Blast",
                symptoms: "Diamond-shaped lesions with gray centers and brown margins on leaves",
                treatment: [
                    "Apply fungicides containing tricyclazole or azoxystrobin",
                    "Reduce nitrogen fertilizer application",
                    "Ensure proper water management"
                ],
                prevention: [
                    "Plant resistant varieties",
                    "Avoid excessive nitrogen fertilization",
                    "Practice field sanitation between seasons"
                ]
            }
        ],
        sugarcane: [
            {
                name: "Red Rot",
                symptoms: "A red color inside the sugarcane stalk with white patches, often accompanied by a sour smell.",
                treatment: [
                    "Remove and burn infected plants to prevent spread.",
                    "Avoid planting infected setts (seed cane).",
                    "Apply Bordeaux mixture to control fungal growth."
                ],
                prevention: [
                    "Plant only certified disease-free setts.",
                    "Practice crop rotation with other non-host crops.",
                    "Select resistant sugarcane varieties."
                ]
            }
        ]
    };

    // Handle drag and drop events
    uploadBox.addEventListener('dragover', function(e) {
        e.preventDefault();
        this.classList.add('drag-over');
    });

    uploadBox.addEventListener('dragleave', function() {
        this.classList.remove('drag-over');
    });

    uploadBox.addEventListener('drop', function(e) {
        e.preventDefault();
        this.classList.remove('drag-over');
        
        if (e.dataTransfer.files.length) {
            imageUpload.files = e.dataTransfer.files;
            handleImageUpload();
        }
    });

    // Handle click on upload box
    uploadBox.addEventListener('click', function() {
        imageUpload.click();
    });

    // Handle file selection
    imageUpload.addEventListener('change', handleImageUpload);

    function handleImageUpload() {
        const file = imageUpload.files[0];
        if (file && file.type.match('image.*')) {
            const reader = new FileReader();
            
            reader.onload = function(e) {
                previewImage.src = e.target.result;
                analyzeBtn.disabled = false;
                
                // Show preview and temporary "analyzing" state
                resultPlaceholder.style.display = 'none';
                resultContent.style.display = 'block';
                
                diseaseName.textContent = "Analyzing...";
                diseaseConfidence.textContent = "";
                cropTypeResult.textContent = "";
                diseaseSymptoms.textContent = "";
                treatmentList.innerHTML = "";
                preventionList.innerHTML = "";
            };
            
            reader.readAsDataURL(file);
        }
    }

    // Handle analyze button click
    analyzeBtn.addEventListener('click', function() {
        if (!imageUpload.files.length) return;
        
        simulateDiseaseDetection();
    });

    function simulateDiseaseDetection() {
        diseaseName.textContent = "Analyzing image...";
        diseaseConfidence.textContent = "";
        cropTypeResult.textContent = "";
        diseaseSymptoms.textContent = "";
        treatmentList.innerHTML = "";
        preventionList.innerHTML = "";
        
        setTimeout(function() {
            const cropType = document.getElementById('crop-type').value;
            
            let detectedCrop = cropType;
            if (!detectedCrop || detectedCrop === 'auto-detect') {
                const crops = Object.keys(diseaseDatabase);
                detectedCrop = crops[Math.floor(Math.random() * crops.length)];
            }
            
            const cropDiseases = diseaseDatabase[detectedCrop] || [];
            
            if (cropDiseases.length > 0) {
                const randomDisease = cropDiseases[Math.floor(Math.random() * cropDiseases.length)];
                const confidence = (Math.random() * 30 + 70).toFixed(0);
                
                diseaseName.textContent = randomDisease.name;
                diseaseConfidence.textContent = `Confidence: ${confidence}%`;
                cropTypeResult.textContent = `Crop: ${detectedCrop.charAt(0).toUpperCase() + detectedCrop.slice(1)}`;
                diseaseSymptoms.textContent = randomDisease.symptoms;
                
                treatmentList.innerHTML = '';
                randomDisease.treatment.forEach(treatment => {
                    const li = document.createElement('li');
                    li.textContent = treatment;
                    treatmentList.appendChild(li);
                });
                
                preventionList.innerHTML = '';
                randomDisease.prevention.forEach(tip => {
                    const li = document.createElement('li');
                    li.textContent = tip;
                    preventionList.appendChild(li);
                });
            } else {
                diseaseName.textContent = "No diseases detected";
                diseaseConfidence.textContent = "";
                cropTypeResult.textContent = `Crop: ${detectedCrop.charAt(0).toUpperCase() + detectedCrop.slice(1)}`;
                diseaseSymptoms.textContent = "The image appears to show a healthy plant.";
                treatmentList.innerHTML = "<li>No treatment needed</li>";
                preventionList.innerHTML = "<li>Continue current care practices</li>";
            }
        }, 2000); // 2 second delay to simulate processing
    }
});
