const extensionLabs={
"grouping-table-rows":["pandas","A DataFrame stores named columns. The groupby call collects rows with the same field, then sum combines their kg values.","pandas","The two A records total 13 kg. Selecting the kg column before aggregation avoids summing unrelated columns.",`import pandas as pd
rows = [("A", 6), ("B", 8), ("A", 7)]
table = pd.DataFrame(rows, columns=["field", "kg"])
totals = table.groupby("field")["kg"].sum()
print(totals["A"])`],
"vectors-matrices":["NumPy","A NumPy array stores numbers with a shape. The @ operator pairs matrix rows with the vector and performs the dot products.","numpy","The result is [-3, 2]. Try changing the first row to [0, 1]. Compare @ with * to see the difference between a matrix product and elementwise multiplication.",`import numpy as np
A = np.array([[0, -1], [1, 0]])
v = np.array([2, 3])
print((A @ v).tolist())`],
"scaling-features":["scikit-learn","Fit the scaler on training rows and reuse it for a new observation. A list of single-item rows represents one feature per example.","scikit-learn","The output is 2.0. Fitting a new scaler to the single observation would discard the training scale.",`from sklearn.preprocessing import StandardScaler
scaler = StandardScaler()
scaler.fit([[1], [5]])
print(scaler.transform([[7]])[0, 0])`],
"linear-regression":["scikit-learn","The fit method learns the slope and intercept. Predict expects a table with the same number of input columns used during training.","scikit-learn","The prediction rounds to 9.0. Check the slope with model.coef_ and the intercept with model.intercept_.",`from sklearn.linear_model import LinearRegression
model = LinearRegression()
model.fit([[1], [2], [3]], [3, 5, 7])
result = model.predict([[4]])
print(round(float(result[0]), 3))`],
"gradients-backpropagation":["PyTorch","Set requires_grad on the weight to track how the loss depends on it. Calling backward computes the derivative and stores it on the weight.","torch","You should see 1.0 for the loss and 6.0 for the derivative. Try a target of 8. Start a new calculation to avoid accumulating old gradients.",`import torch
w = torch.tensor(2.0, requires_grad=True)
prediction = 3 * w
loss = (prediction - 5) ** 2
loss.backward()
print(loss.item(), w.grad.item())`],
"gradient-descent":["PyTorch","An optimiser updates the weight for you. Clear gradients at the start of each step, build the loss again, compute the derivative and apply the update.","torch","You should get 2.625, matching the manual update. Compare learning rates of 0.25 and 0.5. Omitting zero_grad would add gradients from older steps.",`import torch
w = torch.tensor(0.0, requires_grad=True)
opt = torch.optim.SGD([w], lr=0.25)
for _ in range(3):
    opt.zero_grad()
    loss = (w - 3) ** 2
    loss.backward()
    opt.step()
print(w.item())`]
};
function extensionLab(){
 const lab=extensionLabs[l.slug];
 if(!lab)return '';
 const [pkg,why,install,after,script]=lab;
 return '<details class="answer"><summary>'+icon('flask-conical')+'Local lab · '+pkg+icon('chevron-down')+'</summary><p>'+esc(why)+'</p><p>Run this example on your computer, outside the browser lab. Use a <a class="ext" href="#lesson/environments-packages">virtual environment</a> with '+(install==='torch'?link('https://pytorch.org/get-started/locally/','PyTorch installed'):'<code>python -m pip install '+install+'</code> in its terminal')+'.</p><pre>'+colour(script)+'</pre><p>'+esc(after)+'</p>'+btn('copylab','copy','Copy local example','border')+'</details>'
}
