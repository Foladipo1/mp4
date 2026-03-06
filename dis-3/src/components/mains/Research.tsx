export default function research(){
    return (
        <main>
            <h2>Research Projects</h2>

            <div className="research-item">
                <h3>Cross-Modal Interpretability Study: Vision & NLP</h3>
                <p><strong>Technologies:</strong> PyTorch, Grad-CAM, BERT, LIME, ResNet-50</p>
                <p><em>2025</em></p>
                <ul>
                    <li>Evaluated gradient-based attribution methods and LIME on BERT sentiment analysis across multiple
                        datasets
                    </li>
                    <li>Tested 4 saliency methods (Grad-CAM, Integrated Gradients, Saliency Maps, Occlusion) on
                        ResNet-50 image recognition tasks
                    </li>
                    <li>Designed and conducted human evaluation studies with 30 text annotators and 20 vision
                        participants to measure alignment between model explanations and human reasoning
                    </li>
                    <li>Found gradient methods achieved 5× higher human alignment than LIME in text tasks; CAM methods
                        substantially outperformed Integrated Gradients in vision tasks
                    </li>
                    <li>Contributed to understanding which interpretability methods best match human intuition across
                        modalities
                    </li>
                </ul>
            </div>

            <div className="research-item">
                <h3>Medical Imaging Classification with Deep Learning</h3>
                <p><strong>Foremost Radiology Consultant Limited</strong> | Lagos, Nigeria</p>
                <p><strong>Technologies:</strong> PyTorch, CNNs, Transfer Learning</p>
                <p><em>Summer 2025</em></p>
                <ul>
                    <li>Evaluated multiple CNN architectures (ResNet, DenseNet, EfficientNet) for medical scan
                        classification across different imaging modalities
                    </li>
                    <li>Conducted comparative accuracy analysis identifying performance gaps between architectures on
                        various scan types
                    </li>
                    <li>Documented model behavior on edge cases and challenging clinical scenarios for radiologist
                        review
                    </li>
                    <li>Collaborated with radiologists to define clinically-relevant evaluation criteria and interpret
                        model predictions in medical context
                    </li>
                </ul>
            </div>
        </main>
    )
}