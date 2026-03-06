export default function experience() {
    return (
        <main>
            <h2>Professional Experience</h2>

            <div className="experience-item">
                <h3>Machine Learning Intern</h3>
                <p><strong>Foremost Radiology Consultant Limited</strong> | Lagos, Nigeria</p>
                <p><em>Summer 2025</em></p>
                <ul>
                    <li>Evaluated multiple CNN architectures for medical scan classification, analyzing model
                        performance across different imaging modalities and scan types
                    </li>
                    <li>Conducted comparative accuracy analysis using PyTorch, identifying performance gaps and
                        documenting model behavior on edge cases for clinical review
                    </li>
                    <li>Collaborated with radiologists to define evaluation criteria and interpret model predictions in
                        clinical context
                    </li>
                </ul>
            </div>

            <div className="experience-item">
                <h3>Course Assistant — Algorithms & Machine Learning</h3>
                <p><strong>Boston University</strong> | Boston, MA</p>
                <p><em>2023 – Present</em></p>
                <ul>
                    <li>Led office hours and lab sessions for 200+ students, explaining modern deep learning
                        architectures including CNNs, RNNs, Transformers, and GANs
                    </li>
                    <li>Simplified complex concepts like backpropagation and optimization techniques using analogies and
                        visual demonstrations
                    </li>
                    <li>Debugged PyTorch implementations and reviewed student projects on neural network training,
                        hyperparameter tuning, and algorithmic problem-solving
                    </li>
                </ul>
            </div>

            <div className="experience-item">
                <h3>Independent Technology Consultant</h3>
                <p><strong>Freelance</strong> | Remote</p>
                <p><em>2021 – 2023</em></p>
                <ul>
                    <li>Provided one-on-one and at-home instruction teaching coding fundamentals to younger students
                        using Python and JavaScript
                    </li>
                    <li>Educated older clients on AI safety, cybersecurity best practices, and general IT
                        troubleshooting
                    </li>
                    <li>Delivered personalized technical support including device setup, error resolution, and software
                        training
                    </li>
                </ul>
            </div>
        </main>
    )
}