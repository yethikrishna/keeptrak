import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { contractAPI } from '../services/api';
import { Contract } from '../types';
import { format } from 'date-fns';
import { useForm } from 'react-hook-form';

const ContractsPage: React.FC = () => {
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingContract, setEditingContract] = useState<Contract | null>(null);
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Partial<Contract>>();

  useEffect(() => {
    loadContracts();
  }, []);

  const loadContracts = async () => {
    try {
      const data = await contractAPI.getAll();
      setContracts(data);
    } catch (error) {
      console.error('Failed to load contracts:', error);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data: Partial<Contract>) => {
    try {
      setError('');
      if (editingContract) {
        await contractAPI.update(editingContract.id, data);
      } else {
        await contractAPI.create(data as any);
      }
      setShowModal(false);
      reset();
      setEditingContract(null);
      loadContracts();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Operation failed');
    }
  };

  const handleEdit = (contract: Contract) => {
    setEditingContract(contract);
    reset({
      ...contract,
      startDate: contract.startDate ? format(new Date(contract.startDate), 'yyyy-MM-dd') : '',
      endDate: contract.endDate ? format(new Date(contract.endDate), 'yyyy-MM-dd') : '',
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this contract?')) {
      await contractAPI.delete(id);
      loadContracts();
    }
  };

  const openCreateModal = () => {
    setEditingContract(null);
    reset({
      status: 'ACTIVE',
      startDate: format(new Date(), 'yyyy-MM-dd'),
    });
    setShowModal(true);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Contracts</h1>
            <p className="text-gray-600">Manage your client contracts</p>
          </div>
          <button onClick={openCreateModal} className="btn btn-primary">
            + New Contract
          </button>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card">
            <p className="text-sm text-gray-600">Total Contracts</p>
            <p className="text-2xl font-bold text-gray-900">{contracts.length}</p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-600">Active Contracts</p>
            <p className="text-2xl font-bold text-green-600">
              {contracts.filter((c) => c.status === 'ACTIVE').length}
            </p>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : contracts.length === 0 ? (
          <div className="card text-center py-12">
            <span className="text-5xl mb-4 block">📋</span>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No contracts yet</h3>
            <p className="text-gray-600 mb-4">Document your client agreements</p>
            <button onClick={openCreateModal} className="btn btn-primary">
              Create Contract
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {contracts.map((contract) => (
              <div key={contract.id} className="card">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{contract.clientName}</h3>
                      <span className={`status-badge status-${contract.status.toLowerCase()}`}>
                        {contract.status}
                      </span>
                    </div>
                    {contract.clientEmail && (
                      <p className="text-gray-600 mb-2">{contract.clientEmail}</p>
                    )}
                    <p className="text-gray-700 mb-3 whitespace-pre-wrap">{contract.terms}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                      <span>Start: {format(new Date(contract.startDate), 'MMM dd, yyyy')}</span>
                      {contract.endDate && (
                        <span>End: {format(new Date(contract.endDate), 'MMM dd, yyyy')}</span>
                      )}
                      {contract.value && (
                        <span className="font-semibold text-gray-900">
                          Value: {formatCurrency(contract.value)}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex space-x-2 ml-4">
                    <button
                      onClick={() => handleEdit(contract)}
                      className="text-primary-600 hover:text-primary-800"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(contract.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                {editingContract ? 'Edit Contract' : 'Create Contract'}
              </h2>

              {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="label">Client Name</label>
                  <input
                    type="text"
                    {...register('clientName', { required: 'Client name is required' })}
                    className="input"
                    placeholder="Acme Corp"
                  />
                  {errors.clientName && (
                    <p className="mt-1 text-sm text-red-600">{errors.clientName.message}</p>
                  )}
                </div>

                <div>
                  <label className="label">Client Email (optional)</label>
                  <input
                    type="email"
                    {...register('clientEmail')}
                    className="input"
                    placeholder="client@example.com"
                  />
                </div>

                <div>
                  <label className="label">Contract Value (optional)</label>
                  <input
                    type="number"
                    step="0.01"
                    {...register('value', { valueAsNumber: true })}
                    className="input"
                    placeholder="5000.00"
                  />
                </div>

                <div>
                  <label className="label">Status</label>
                  <select {...register('status')} className="input">
                    <option value="ACTIVE">Active</option>
                    <option value="EXPIRED">Expired</option>
                    <option value="TERMINATED">Terminated</option>
                  </select>
                </div>

                <div>
                  <label className="label">Start Date</label>
                  <input
                    type="date"
                    {...register('startDate', { required: 'Start date is required' })}
                    className="input"
                  />
                  {errors.startDate && (
                    <p className="mt-1 text-sm text-red-600">{errors.startDate.message}</p>
                  )}
                </div>

                <div>
                  <label className="label">End Date (optional)</label>
                  <input
                    type="date"
                    {...register('endDate')}
                    className="input"
                  />
                </div>

                <div>
                  <label className="label">Terms & Conditions</label>
                  <textarea
                    {...register('terms', { required: 'Terms are required' })}
                    className="input"
                    rows={5}
                    placeholder="Describe the contract terms and conditions..."
                  />
                  {errors.terms && (
                    <p className="mt-1 text-sm text-red-600">{errors.terms.message}</p>
                  )}
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowModal(false);
                      setEditingContract(null);
                      reset();
                    }}
                    className="flex-1 btn btn-secondary"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="flex-1 btn btn-primary">
                    {editingContract ? 'Update' : 'Create'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ContractsPage;